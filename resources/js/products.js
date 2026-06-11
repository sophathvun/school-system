const csrfToken = document
    .querySelector('meta[name="csrf-token"]')
    .getAttribute("content");
import { showToast, showConfirm, showSuccess } from "./helpers/tabler-alert";
import { showAlert } from "./helpers/sweet-alert2";
import { renderPagination, renderPageInfo } from "./helpers/pagination";

// DOM Elements
const productsTable = document.getElementById("productsTable");
const productForm = document.getElementById("productForm");
const modalElement = document.getElementById("productModal");
const modalTitle = document.getElementById("modalTitle");
const submitBtn = document.getElementById("submitBtn");

// Action buttons
const btnNewUnit = document.getElementById("btnNewUnit");
const btnNewUnitMobile = document.getElementById("btnNewUnitMobile");

// Initialize modal
const bsModal = new bootstrap.Modal(modalElement);

// Store all units in memory
let allProducts = [];

// Search units
const searchInput = document.getElementById("units-search");

//---- Fetch All Units ----//
const fetchProducts = async (page = 1, perPage = 10) => {
    let row = "";
    const searchValue = searchInput ? searchInput.value : "";

    try {
        const response = await fetch(
            `/products/fetch?page=${page}&perPage=${perPage}&search=${searchValue}`,
        );
        const result = await response.json();
        allProducts = result.data;

        const isAactive = "<span class='badge bg-success-lt'>Active</span>";
        const isInactive = "<span class='badge bg-danger-lt'>Inactive</span>";

        allProducts.forEach((product, index) => {
            row += `
            <tr>
                <td>${index + 1}.</td>
                <td>${product.product_code}</td>
                <td>${product.product_name}</td>
                <td>${product.description}</td>
                <td>${product.category_id}</td>
                <td>${product.unit_id}</td>
                <td>${product.cost_price}</td>
                <td>${product.selling_price}</td>
                <td>${product.stock_quantity}</td>
                <td>${product.reorder_level}</td>
                <td>${product.image}</td>
                <td>${product.status ? isAactive : isInactive}</td>
                <td class="text-center">
                    <button onclick="products.openEditModal(${product.id})" class="btn btn-primary btn-sm"><i class="ti ti-pencil icon"></i>Edit</button>
                    <button onclick="products.deleteProduct(${product.id})" class="btn btn-danger btn-sm"><i class="ti ti-trash icon"></i>Delete</button>                
                </td>
            </tr>`;
        });
        productsTable.innerHTML = row;
        renderPagination(
            result,
            "units-pagination-container",
            "units-per-page",
            fetchProducts,
        );
        renderPageInfo(result);
    } catch (error) {
        console.error("Error fetching units:", error);
    }
};

// Fetch per page
const perPageInput = document.getElementById("units-per-page");
const fetchPerPage = () => {
    const perPage = parseInt(perPageInput.value);
    fetchProducts(1, perPage);
};
perPageInput.addEventListener("change", fetchPerPage);

// --- Open create unit modal --- //
const openCreateModal = () => {
    productForm.reset();
    document.getElementById("product_id").value = "";
    modalTitle.textContent = "Create Product";
    submitBtn.textContent = "Create";
    bsModal.show();
};

// --- Open edit unit modal --- //
const openEditModal = (unitId) => {
    // Find unit data inside the allProducts array
    const unit = allProducts.find((u) => u.id === unitId);
    if (!unit) return;

    // Fill form with unit data
    document.getElementById("unit_id").value = unit.id;
    productForm.unit_name.value = unit.unit_name;
    productForm.description.value = unit.description;
    productForm.status.value = unit.status;

    modalTitle.textContent = "Edit Unit";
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

productForm.querySelectorAll("input, textarea").forEach((input) => {
    input.addEventListener("keyup", function (e) {
        clearFieldError(e.target, productForm);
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

// --- Create and update unit --- //
productForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const id = document.getElementById("product_id").value;
    const productCode = productForm.product_code.value;
    const productName = productForm.product_name.value;
    const description = productForm.description.value;
    const categoryId = productForm.category_id.value;
    const unitId = productForm.unit_id.value;
    const costPrice = productForm.cost_price.value;
    const sellingPrice = productForm.selling_price.value;
    const stockQuantity = productForm.stock_quantity.value;
    const reorderLevel = productForm.reorder_level.value;
    const image = productForm.image.value;
    const status = productForm.status.value;

    const data = {
        product_code: productCode,
        product_name: productName,
        description: description,
        category_id: categoryId,
        unit_id: unitId,
        cost_price: costPrice,
        selling_price: sellingPrice,
        stock_quantity: stockQuantity,
        reorder_level: reorderLevel,
        image: image,
        status: status,
    };

    const url = id ? `/products/update/${id}` : "/products/store";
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
            showErrors(productForm, responseData);
            return;
        }
        if (responseData.status === "success") {
            // alert(responseData.message);
            showAlert({
                type: "success",
                title: responseData.message,
            });
            bsModal.hide();
            fetchProducts();
        }
    } catch (error) {
        console.error("Error creating unit:", error);
    }
});

// --- Delete unit --- //
const deleteUnit = async (id) => {
    const result = await showConfirm(
        "Delete Unit",
        "This record will be permanently deleted. Are you sure?",
        "Delete",
    );

    if (result.isConfirmed) {
        try {
            const response = await fetch(`/units/delete/${id}`, {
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
                fetchProducts();
            }
        } catch (error) {
            console.error("Error creating unit:", error);
        }
    }
};

btnNewUnit.addEventListener("click", openCreateModal);
searchInput.addEventListener("keyup", fetchProducts);

fetchProducts();

window.units = {
    openEditModal,
    deleteUnit,
};
