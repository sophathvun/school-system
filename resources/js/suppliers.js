const csrfToken = document
    .querySelector('meta[name="csrf-token"]')
    .getAttribute("content");

import { showToast, showConfirm, showSuccess } from "./helpers/tabler-alert";
import { showAlert } from "./helpers/sweet-alert2";
import { renderPagination, renderPageInfo } from "./helpers/pagination";

const suppliersTable = document.getElementById("suppliersTable");
const supplierForm = document.getElementById("supplierForm");
const modalElement = document.getElementById("supplierModal");
const modalTitle = document.getElementById("supplierModalTitle");
const submitBtn = document.getElementById("submitBtn");

const btnNewSupplier = document.getElementById("btnNewSupplier");
const btnNewSupplierMobile = document.getElementById("btnNewSupplierMobile");

const searchInput = document.getElementById("suppliers-search");
const perPageInput = document.getElementById("suppliers-per-page");

const bsModal = new bootstrap.Modal(modalElement);

let allSuppliers = [];

const fetchSuppliers = async (page = 1, perPage = 10) => {
    let row = "";
    const searchValue = searchInput ? searchInput.value : "";

    try {
        const response = await fetch(
            `/suppliers/fetch?page=${page}&perPage=${perPage}&search=${searchValue}`,
        );

        const result = await response.json();
        allSuppliers = result.data;

        const isActive = "<span class='badge bg-success-lt'>Active</span>";
        const isInactive = "<span class='badge bg-danger-lt'>Inactive</span>";

        allSuppliers.forEach((supplier, index) => {
            row += `
            <tr>
                <td>${result.from + index}</td>
                <td>${supplier.supplier_name}</td>
                <td>${supplier.contact_person ?? ""}</td>
                <td>${supplier.phone ?? ""}</td>
                <td>${supplier.address ?? ""}</td>
                <td>${supplier.status ? isActive : isInactive}</td>
                <td class="text-center">
                    <button onclick="suppliers.openEditModal(${supplier.id})" class="btn btn-primary btn-sm">
                        <i class="ti ti-pencil icon"></i>Edit
                    </button>
                    <button onclick="suppliers.deleteSupplier(${supplier.id})" class="btn btn-danger btn-sm">
                        <i class="ti ti-trash icon"></i>Delete
                    </button>
                </td>
            </tr>`;
        });

        suppliersTable.innerHTML = row;

        renderPagination(
            result,
            "suppliers-pagination-container",
            "suppliers-per-page",
            fetchSuppliers,
        );

        renderPageInfo(result);
    } catch (error) {
        console.error("Error fetching suppliers:", error);
    }
};

const fetchPerPage = () => {
    const perPage = parseInt(perPageInput.value);
    fetchSuppliers(1, perPage);
};

perPageInput.addEventListener("change", fetchPerPage);

searchInput.addEventListener("keyup", () => {
    const perPage = parseInt(perPageInput.value);
    fetchSuppliers(1, perPage);
});

const openCreateModal = () => {
    supplierForm.reset();
    document.getElementById("supplier_id").value = "";

    modalTitle.textContent = "Create Supplier";
    submitBtn.textContent = "Create";

    bsModal.show();
};

const openEditModal = (supplierId) => {
    const supplier = allSuppliers.find((s) => s.id === supplierId);
    if (!supplier) return;

    document.getElementById("supplier_id").value = supplier.id;
    supplierForm.supplier_name.value = supplier.supplier_name;
    supplierForm.contact_person.value = supplier.contact_person ?? "";
    supplierForm.phone.value = supplier.phone ?? "";
    supplierForm.address.value = supplier.address ?? "";
    supplierForm.status.value = supplier.status;

    modalTitle.textContent = "Edit Supplier";
    submitBtn.textContent = "Update";

    bsModal.show();
};

const clearErrors = (form) => {
    const alert = form.querySelector("[data-form-alert]");

    if (alert) {
        alert.textContent = "";
        alert.classList.add("d-none");
    }

    form.querySelectorAll(".is-invalid").forEach((input) => {
        input.classList.remove("is-invalid");
    });

    form.querySelectorAll("[data-error-for]").forEach((span) => {
        span.textContent = "";
    });
};

const clearFieldError = (input, form) => {
    input.classList.remove("is-invalid");

    const errorSpan = form.querySelector(`[data-error-for="${input.name}"]`);

    if (errorSpan) {
        errorSpan.textContent = "";
    }

    if (form.querySelectorAll(".is-invalid").length === 0) {
        const alert = form.querySelector("[data-form-alert]");

        if (alert) {
            alert.textContent = "";
            alert.classList.add("d-none");
        }
    }
};

supplierForm.querySelectorAll("input, textarea, select").forEach((input) => {
    input.addEventListener("keyup", function (e) {
        clearFieldError(e.target, supplierForm);
    });

    input.addEventListener("change", function (e) {
        clearFieldError(e.target, supplierForm);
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

supplierForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const id = document.getElementById("supplier_id").value;

    const data = {
        supplier_name: supplierForm.supplier_name.value,
        contact_person: supplierForm.contact_person.value,
        phone: supplierForm.phone.value,
        address: supplierForm.address.value,
        status: supplierForm.status.value,
    };

    const url = id ? `/suppliers/update/${id}` : "/suppliers/store";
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
            showErrors(supplierForm, responseData);
            return;
        }

        if (responseData.status === "success") {
            showAlert({
                type: "success",
                title: responseData.message,
            });

            bsModal.hide();
            fetchSuppliers();
        }
    } catch (error) {
        console.error("Error saving supplier:", error);
    }
});

const deleteSupplier = async (id) => {
    const result = await showConfirm(
        "Delete Supplier",
        "This supplier will be permanently deleted. Are you sure?",
        "Delete",
    );

    if (!result.isConfirmed) return;

    try {
        const response = await fetch(`/suppliers/delete/${id}`, {
            method: "DELETE",
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
                "X-CSRF-TOKEN": csrfToken,
            },
        });

        const responseData = await response.json();

        if (!response.ok) {
            showToast("error", responseData.message || "An error occurred");
            return;
        }

        if (responseData.status === "success") {
            showSuccess("success", responseData.message);
            fetchSuppliers();
        }
    } catch (error) {
        console.error("Error deleting supplier:", error);
    }
};

btnNewSupplier.addEventListener("click", openCreateModal);
btnNewSupplierMobile.addEventListener("click", openCreateModal);

fetchSuppliers();

window.suppliers = {
    openEditModal,
    deleteSupplier,
};