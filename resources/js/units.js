const csrfToken = document
    .querySelector('meta[name="csrf-token"]')
    .getAttribute("content");
import { showToast, showConfirm, showSuccess } from "./helpers/tabler-alert";
import { showAlert } from "./helpers/sweet-alert2";
// DOM Elements
const unitsTable = document.getElementById("unitsTable");
const unitForm = document.getElementById("unitForm");
const modalElement = document.getElementById("unitModal");
const modalTitle = document.getElementById("modalTitle");
const submitBtn = document.getElementById("submitBtn");

// Action buttons
const btnNewUnit = document.getElementById("btnNewUnit");
const btnNewUnitMobile = document.getElementById("btnNewUnitMobile");

// Initialize modal
const bsModal = new bootstrap.Modal(modalElement);

// Pagination
const renderPagination = (res) => {
    const container = document.getElementById("pagination-container");

    let html = `<ul class="pagination m-0 ms-auto">`;

    // Previous button
    html += `
        <li class="page-item ${res.current_page === 1 ? "disabled" : ""}">
            <a class="page-link" href="#" tabindex="-1" aria-disabled="true" data-page="${res.current_page - 1}">
                <i class="ti ti-chevron-left icon icon-1"></i>
            </a>
        </li>`;


    // Show only 5 pages
    let startPage = Math.max(1, res.current_page - 2);
    let endPage = Math.min(res.last_page, res.current_page + 2);

    // Fix when near beginning
    if (res.current_page <= 3) {
        endPage = Math.min(5, res.last_page);
    }

    // Fix when near end
    if (res.current_page >= res.last_page - 2) {
        startPage = Math.max(1, res.last_page - 4);
    }

    // Page numbers
    for (let i = startPage; i <= endPage; i++) {
        html += `
        <li class="page-item ${i === res.current_page ? "active" : ""}">
            <a class="page-link" href="#" data-page="${i}">
                ${i}
            </a>
        </li>
    `;
    }

    // Next button
    html += `
        <li class="page-item ${res.current_page === res.last_page ? "disabled" : ""}">
            <a class="page-link" href="#" tabindex="-1" aria-disabled="true" data-page="${res.current_page + 1}">
                <i class="ti ti-chevron-right icon icon-1"></i>
            </a>
        </li>`;

    html += `</ul>`;
    container.innerHTML = html;

    // Event listener for pagination
    container.querySelectorAll(".page-link").forEach((link) => {
        link.addEventListener("click", (e) => {
            e.preventDefault();

            const page = parseInt(link.dataset.page);

            if (page < 1 || page > res.last_page || page === res.current_page) {
                return;
            }

            fetchUnits(page);
        });
    });
};

// Page information
const renderPageInfo = (res) => {
    const container = document.getElementById("pageInfor-container");
    let html = `
            <p class="m-0 text-secondary">Showing <strong>${res.from} to ${res.to}</strong> of <strong>${res.total} entries</strong></p>
    `;
    container.innerHTML = html;
};

// Store all units in memory
let allUnits = [];

//---- Fetch All Units ----//
const fetchUnits = async (page = 1) => {
    let row = "";
    try {
        const response = await fetch(`/units/fetch?page=${page}`);
        const result = await response.json();
        allUnits = result.data;

        const isAactive = "<span class='badge bg-success-lt'>Active</span>";
        const isInactive = "<span class='badge bg-danger-lt'>Inactive</span>";

        allUnits.forEach((unit, index) => {
            row += `
            <tr>
                <td>${index + 1}</td>
                <td>${unit.unit_name}</td>
                <td>${unit.description}</td>
                <td>${unit.status ? isAactive : isInactive}</td>
                <td class="text-center">
                    <button onclick="units.openEditModal(${unit.id})" class="btn btn-primary btn-sm"><i class="ti ti-pencil icon"></i>Edit</button>
                    <button onclick="units.deleteUnit(${unit.id})" class="btn btn-danger btn-sm"><i class="ti ti-trash icon"></i>Delete</button>                
                </td>
            </tr>`;
        });
        unitsTable.innerHTML = row;
        renderPagination(result);
        renderPageInfo(result);
    } catch (error) {
        console.error("Error fetching units:", error);
    }
};

// --- Open create unit modal --- //
const openCreateModal = () => {
    unitForm.reset();
    document.getElementById("unit_id").value = "";
    modalTitle.textContent = "Create Unit";
    submitBtn.textContent = "Create";
    bsModal.show();
};

// --- Open edit unit modal --- //
const openEditModal = (unitId) => {
    // Find unit data inside the allUnits array
    const unit = allUnits.find((u) => u.id === unitId);
    if (!unit) return;

    // Fill form with unit data
    document.getElementById("unit_id").value = unit.id;
    unitForm.unit_name.value = unit.unit_name;
    unitForm.description.value = unit.description;
    unitForm.status.value = unit.status;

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

unitForm.querySelectorAll("input, textarea").forEach((input) => {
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

// --- Create and update unit --- //
unitForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const id = document.getElementById("unit_id").value;
    const unitName = unitForm.unit_name.value;
    const description = unitForm.description.value;
    const status = unitForm.status.value;

    const data = {
        unit_name: unitName,
        description: description,
        status: status,
    };

    const url = id ? `/units/update/${id}` : "/units/store";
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
            showErrors(unitForm, responseData);
            return;
        }
        if (responseData.status === "success") {
            // alert(responseData.message);
            showAlert({
                type: "success",
                title: responseData.message,
            });
            bsModal.hide();
            fetchUnits();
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
                fetchUnits();
            }
        } catch (error) {
            console.error("Error creating unit:", error);
        }
    }
};

btnNewUnit.addEventListener("click", openCreateModal);

fetchUnits();

window.units = {
    openEditModal,
    deleteUnit,
};
