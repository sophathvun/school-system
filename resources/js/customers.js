const csrfToken = document.querySelector('meta[name="csrf-token"]').getAttribute('content');
import { showToast, showConfirm } from "./tabler-toasts/alert";

const customerTable = document.getElementById('customerTable');
const createForm = document.getElementById('createCustomerForm');
const customerModal = document.getElementById('createCustomerModal');
const modalTitle = document.getElementById('customerModalTitle');

const btnCCexp = document.getElementById('btnNewCustomerExp');
const btnCCcol = document.getElementById('btnNewCustomerCol');

//const bsCustomerModal = new bootstrap.Modal(customerModal);
const bsCustomerModal = bootstrap.Modal.getOrCreateInstance(customerModal);
customerModal.addEventListener('hidden.bs.modal', () => {
    document.body.classList.remove('modal-open');
    document.querySelectorAll('.modal-backdrop').forEach(el => el.remove());
});

let allCustomers = [];

//Pagingation
const renderPagination = (res) => {
    const container = document.getElementById("pagination-container");
    if (!container) return;

    let html = `<ul class="pagination m-0 ms-auto">`;

    html += `
        <li class="page-item ${res.current_page === 1 ? "disabled" : ""}">
            <a class="page-link" href="#" data-page="${res.current_page - 1}">
                <i class="ti ti-chevron-left icon icon-1"></i>
            </a>
        </li>`;

    let startPage = Math.max(1, res.current_page - 2);
    let endPage = Math.min(res.last_page, res.current_page + 2);

    if (res.current_page <= 3) {
        endPage = Math.min(5, res.last_page);
    }

    if (res.current_page >= res.last_page - 2) {
        startPage = Math.max(1, res.last_page - 4);
    }

    for (let i = startPage; i <= endPage; i++) {
        html += `
            <li class="page-item ${i === res.current_page ? "active" : ""}">
                <a class="page-link" href="#" data-page="${i}">
                    ${i}
                </a>
            </li>`;
    }

    html += `
        <li class="page-item ${res.current_page === res.last_page ? "disabled" : ""}">
            <a class="page-link" href="#" data-page="${res.current_page + 1}">
                <i class="ti ti-chevron-right icon icon-1"></i>
            </a>
        </li>`;

    html += `</ul>`;
    container.innerHTML = html;

    container.querySelectorAll(".page-link").forEach((link) => {
        link.addEventListener("click", (e) => {
            e.preventDefault();

            const page = parseInt(link.dataset.page);

            if (page < 1 || page > res.last_page || page === res.current_page) {
                return;
            }

            fetchCustomers(page);
        });
    });
};

const renderPageInfo = (res) => {
    const container = document.getElementById("pageInfor-container");
    if (!container) return;

    container.innerHTML = `
        <p class="m-0 text-secondary">
            Showing <strong>${res.from ?? 0} to ${res.to ?? 0}</strong>
            of <strong>${res.total}</strong> entries
        </p>`;
};

// Fetch customers
const fetchCustomers = async (page = 1) => {
    let row = '';

    try {
        const response = await fetch(`/customers/fetch?page=${page}`);
        const result = await response.json();

        allCustomers = result.data;

        allCustomers.forEach((customer, index) => {
            const formattedPhone = formatPhoneNumber(customer.phone);

            row += `
            <tr>
                <td>${result.from + index}</td>
                <td>${customer.name}</td>
                <td>${formattedPhone}</td>
                <td class="text-center">
                    <button onclick="customers.openEditModal(${customer.id})" class="btn btn-primary btn-sm">
                        <i class="ti ti-pencil icon"></i>
                        Edit
                    </button>
                    <button onclick="customers.deleteCustomer(${customer.id})" class="btn btn-danger btn-sm">
                        <i class="ti ti-trash icon"></i>
                        Delete
                    </button>
                </td>
            </tr>`;
        });

        customerTable.innerHTML = row;

        renderPagination(result);
        renderPageInfo(result);

    } catch (error) {
        console.error('Error fetching customers:', error);
    }
};

const clearErrors = (form) => {
    const alert = form.querySelector("[data-form-alert]");
    if (alert) {
        alert.textContent = '';
        alert.classList.add("d-none");
    }

    form.querySelectorAll(".is-invalid").forEach((input) => {
        input.classList.remove("is-invalid");
    });

    form.querySelectorAll("[data-error-for]").forEach((span) => {
        span.textContent = '';
    });
};

const clearFieldError = (input, form) => {
    input.classList.remove('is-invalid');

    const errorSpan = form.querySelector(`[data-error-for="${input.name}"]`);

    if (errorSpan) {
        errorSpan.textContent = '';
    }

    if (form.querySelectorAll('.is-invalid').length === 0) {
        const alert = form.querySelector('[data-form-alert]');
        if (alert) {
            alert.textContent = '';
            alert.classList.add('d-none');
        }
    }
};

createForm.querySelectorAll('input, textarea').forEach((input) => {
    input.addEventListener('keyup', function (e) {
        clearFieldError(e.target, createForm);
    });
});

const showErrors = (form, responseData) => {
    clearErrors(form);

    const alert = form.querySelector("[data-form-alert]");
    if (alert) {
        alert.textContent = 'Name must not empty';
        alert.classList.remove("d-none");
    }

    const errorList = responseData.errors || {};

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



// Open create modal
const openCreateModal = () => {
    createForm.reset();
    clearErrors(createForm);

    document.getElementById('customer_id').value = '';

    if (modalTitle) modalTitle.textContent = 'Add New Customer';

    bsCustomerModal.show();
};

// Open edit modal
const openEditModal = (customerId) => {
    const customer = allCustomers.find(c => c.id === customerId);

    if (!customer) return;

    clearErrors(createForm);

    document.getElementById('customer_id').value = customer.id;
    createForm.name.value = customer.name;
    createForm.phone.value = customer.phone;

    if (modalTitle) modalTitle.textContent = 'Edit Customer';

    bsCustomerModal.show();
};

// Create or update customer
createForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const id = document.getElementById('customer_id').value;

    const data = {
        name: createForm.name.value,
        phone: createForm.phone.value,
    };

    const url = id ? `/customers/update/${id}` : '/customers/store';
    const method = id ? 'PUT' : 'POST';

    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
                'X-CSRF-TOKEN': csrfToken,
            },
            body: JSON.stringify(data)
        });

        const responseData = await response.json();

        if (responseData.status === 'error') {
            showErrors(createForm, responseData);
            return;
        }

        if (responseData.status === 'success') {
            showToast('success', responseData.message);

            bsCustomerModal.hide();
            createForm.reset();

            await fetchCustomers();
        }

    } catch (error) {
        console.error('Error saving customer:', error);
    }
});

// Delete customer
const deleteCustomer = async (id) => {
    const result = await showConfirm(
        'Delete Customer',
        'This customer will be permanently deleted.',
        'Delete'
    );

    if (!result.isConfirmed) return;

    try {
        const response = await fetch(`/customers/delete/${id}`, {
            method: 'DELETE',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
                'X-CSRF-TOKEN': csrfToken,
            },
        });

        const responseData = await response.json();

        if (!response.ok) {
            showToast(
                'error',
                responseData.message || responseData.text || 'An error occurred'
            );
            return;
        }

        if (responseData.status === 'success') {
            showToast('success', responseData.message);
            await fetchCustomers();
        }

    } catch (error) {
        console.error('Error deleting customer:', error);
    }
};

// Format phone
const formatPhoneNumber = (phoneInput) => {
    if (!phoneInput) return '';

    let phoneStr = phoneInput.toString().replace(/\s+/g, '').trim();

    if (!phoneStr.startsWith('0')) {
        phoneStr = '0' + phoneStr;
    }

    if (phoneStr.length === 9) {
        return phoneStr.replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3');
    }

    if (phoneStr.length === 10) {
        return phoneStr.replace(/(\d{3})(\d{3})(\d{4})/, '$1 $2 $3');
    }

    return phoneStr;
};

// Button events
if (btnCCexp) {
    btnCCexp.addEventListener('click', (e) => {
        e.preventDefault();
        openCreateModal();
    });
}

if (btnCCcol) {
    btnCCcol.addEventListener('click', (e) => {
        e.preventDefault();
        openCreateModal();
    });
}


fetchCustomers();

window.customers = {
    openEditModal,
    deleteCustomer
};