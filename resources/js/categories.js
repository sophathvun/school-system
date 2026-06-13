const csrfToken = document
    .querySelector('meta[name="csrf-token"]')
    .getAttribute("content");
import { showToast, showConfirm, showSuccess } from "./helpers/tabler-alert";
import { showAlert } from "./helpers/sweet-alert2";
import { renderPagination, renderPageInfo } from "./helpers/pagination";

// DOM Elements
const categoryTable = document.getElementById("categoriesTable");
const categoryForm = document.getElementById("categoryForm");
const modalElement = document.getElementById("categoryModal");
const modalTitle = document.getElementById("modalTitle");
const submitBtn = document.getElementById("submitBtn");

// Action buttons
const btnNewCategory = document.getElementById("btnNewCategory");
const btnNewCategoryMobile = document.getElementById("btnNewCategoryMobile");

// Initialize modal
const bsModal = new bootstrap.Modal(modalElement);

// Store all categories in memory
let allCategories = [];

// Search categories
const searchInput = document.getElementById("categories-search");

//---- Fetch All Categories ----//
const fetchCategories = async (page = 1, perPage = 10) => {
    let row = "";
    const searchValue = searchInput ? searchInput.value : "";

    try {
        const response = await fetch(
            `/categories/fetch?page=${page}&perPage=${perPage}&search=${searchValue}`,
        );
        const result = await response.json();
        allCategories = result.data;

        const isAactive = "<span class='badge bg-success-lt'>Active</span>";
        const isInactive = "<span class='badge bg-danger-lt'>Inactive</span>";

        allCategories.forEach((category, index) => {
            row += `
            <tr>
                <td>${index + 1}</td>
                <td>${category.category_name}</td>
                <td>${category.description}</td>
                <td>${category.status ? isAactive : isInactive}</td>
                <td class="text-center">
                    <button onclick="categories.openEditModal(${category.id})" class="btn btn-primary btn-sm"><i class="ti ti-pencil icon"></i>Edit</button>
                    <button onclick="categories.deleteCategory(${category.id})" class="btn btn-danger btn-sm"><i class="ti ti-trash icon"></i>Delete</button>                
                </td>
            </tr>`;
        });
        categoryTable.innerHTML = row;
        renderPagination(
            result,
            "categories-pagination-container",
            "categories-per-page",
            fetchCategories,
        );
        renderPageInfo(result);
    } catch (error) {
        console.error("Error fetching categories:", error);
    }
};

// Fetch per page
const perPageInput = document.getElementById("categories-per-page");
const fetchPerPage = () => {
    const perPage = parseInt(perPageInput.value);
    fetchCategories(1, perPage);
};
perPageInput.addEventListener("change", fetchPerPage);

// --- Open create category modal --- //
const openCreateModal = () => {
    categoryForm.reset();
    document.getElementById("category_id").value = "";
    modalTitle.textContent = "Create Category";
    submitBtn.textContent = "Create";
    bsModal.show();
};

// --- Open edit category modal --- //
const openEditModal = (categoryId) => {
    // Find category data inside the allCategories array
    const category = allCategories.find((c) => c.id === categoryId);
    if (!category) return;

    // Fill form with category data
    document.getElementById("category_id").value = category.id;
    categoryForm.category_name.value = category.category_name;
    categoryForm.description.value = category.description;
    categoryForm.status.value = category.status;

    modalTitle.textContent = "Edit Category";
    submitBtn.textContent = "Update";
    bsModal.show();
};

// Clear errors and alerts on form submit
const clearErrors = (form) => {
    const alert = form.querySelector("[data-form-alert]");
    alert.textContent = "";
    alert.classList.add("d-none");

    form.querySelectorAll(".is-invalid").forEach((input) => {
        input.classList.remove("is-invalid");
    });

    form.querySelectorAll("[data-error-for]").forEach((span) => {
        span.textContent = "";
    });
};

// Clear errors and alerts on field change
const clearFieldError = (input, form) => {
    input.classList.remove("is-invalid");

    const errorSpan = form.querySelector(`[data-error-for="${input.name}"]`);

    if (errorSpan) {
        errorSpan.textContent = "";
    }

    // Hide alert only if no invalid fields remain
    if (form.querySelectorAll(".is-invalid").length === 0) {
        const alert = form.querySelector("[data-form-alert]");

        if (alert) {
            alert.textContent = "";
            alert.classList.add("d-none");
        }
    }
};

categoryForm.querySelectorAll("input, textarea").forEach((input) => {
    input.addEventListener("keyup", function (e) {
        clearFieldError(e.target, unitForm);
    });
});

const showErrors = (form, error) => {
    clearErrors(form);

    const alert = form.querySelector("[data-form-alert]");
    alert.textContent = "Please fix the following errors:";
    alert.classList.remove("d-none");

    const errorList = error.message || {};

    for (const name in errorList) {
        const messages = errorList[name];

        const input = form.querySelector(`[name="${name}"]`);
        const feedback = form.querySelector(`[data-error-for="${name}"]`);

        if (input) {
            input.classList.add("is-invalid");
        }

        if (feedback) {
            feedback.textContent = messages[0];
        }
    }
};

// --- Create and update category --- //
categoryForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const id = document.getElementById("category_id").value;
    const categoryName = categoryForm.category_name.value;
    const description = categoryForm.description.value;
    const status = categoryForm.status.value;

    const data = {
        category_name: categoryName,
        description: description,
        status: status,
    };

    const url = id ? `/categories/update/${id}` : "/categories/store";
    const method = id ? "PUT" : "POST";

    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
                "X-CSRF-TOKEN": csrfToken,
            },
            body: JSON.stringify(data),
        });

        const responseData = await response.json();

        if (responseData.status === "error") {
            showErrors(categoryForm, responseData);
            return;
        }
        if (responseData.status === "success") {
            // alert(responseData.message);
            showAlert({
                type: "success",
                title: responseData.message,
            });
            bsModal.hide();
            fetchCategories();
        }
    } catch (error) {
        console.error("Error creating category:", error);
    }
});

// --- Delete category --- //
const deleteCategory = async (id) => {
    const result = await showConfirm(
        "Delete Category",
        "This record will be permanently deleted. Are you sure?",
        "Delete",
    );

    if (result.isConfirmed) {
        try {
            const response = await fetch(`/categories/delete/${id}`, {
                method: "DELETE",
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json",
                    "X-CSRF-TOKEN": csrfToken,
                },
            });
            const responseData = await response.json();
            if (!response.ok) {
                const errorMessage = responseData.text || "An error occurred";
                alert(errorMessage);
                return;
            }
            if (responseData.status === "success") {
                showSuccess("success", responseData.message);
                fetchCategories();
            }
        } catch (error) {
            console.error("Error creating category:", error);
        }
    }
};

btnNewCategory.addEventListener("click", openCreateModal);
searchInput.addEventListener("keyup", fetchCategories);

fetchCategories();

window.categories = {
    openEditModal,
    deleteCategory,
};
