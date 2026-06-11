const csrfToken = document
    .querySelector('meta[name="csrf-token"]')
    .getAttribute("content");
import { showAlert, showConfirm } from "./helpers/sweet-alert2";
// DOM Elements
const categoriesTable = document.getElementById("categoriesTable");
const categoryForm = document.getElementById("createCategoryForm");
const modalElement = document.getElementById("createCategoryModal");
const modalTitle = document.getElementById("modalTitle");
const submitBtn = document.getElementById("submitBtn");

// Action buttons
const btnNewCategory = document.getElementById("btnNewCategory");
const btnNewCategoryMobile = document.getElementById("btnNewCategoryMobile");

// Initialize modal
const bsModal = new bootstrap.Modal(modalElement);

// Store all categories in memory
let allCategories = [];

//---- Fetch All Categories ----//
const fetchCategories = async () => {
    let row = "";
    try {
        const response = await fetch("/categories/fetch");
        allCategories = await response.json();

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
                    <button onclick="categories.openEditModal(${category.id})" class="btn btn-primary btn-sm"><i class="ti ti-edit icon"></i>Edit</button>
                    <button onclick="categories.deleteCategory(${category.id})" class="btn btn-danger btn-sm"><i class="ti ti-trash icon"></i>Delete</button>                
                </td>
            </tr>`;
        });
        categoriesTable.innerHTML = row;
    } catch (error) {
        console.error("Error fetching categories:", error);
    }
};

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

window.categories = {
    openEditModal,
};

fetchCategories();
