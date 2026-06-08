const csrfToken = document.querySelector('meta[name="csrf-token"]').getAttribute('content');

const customerTable = document.getElementById('customerTable');
const createForm = document.getElementById('createCustomerForm');
const customerModal = document.getElementById('createCustomerModal');
const modalTitle = document.getElementById('customerModalTitle');

const btnCCexp = document.getElementById('btnNewCustomerExp');
const btnCCcol = document.getElementById('btnNewCustomerCol');

const bsCustomerModal = new bootstrap.Modal(customerModal);

let allCustomers = [];

// Fetch customers
const fetchCustomers = async () => {
    let row = '';

    try {
        const response = await fetch('/customers/fetch');
        allCustomers = await response.json();

        allCustomers.forEach((customer, index) => {
            const formattedPhone = formatPhoneNumber(customer.phone);

            row += `
            <tr>
                <td>${index + 1}</td>
                <td>${customer.name}</td>
                <td>${formattedPhone}</td>
                <td>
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

    } catch (error) {
        console.error('Error fetching customers:', error);
    }
};

// Open create modal
const openCreateModal = () => {
    createForm.reset();
    document.getElementById('customer_id').value = '';

    if (modalTitle) modalTitle.textContent = 'Add New Customer';

    bsCustomerModal.show();
};

// Open edit modal
const openEditModal = (customerId) => {
    const customer = allCustomers.find(c => c.id === customerId);

    if (!customer) return;

    document.getElementById('customer_id').value = customer.id;
    createForm.customer_name.value = customer.name;
    createForm.customer_phone.value = customer.phone;

    if (modalTitle) modalTitle.textContent = 'Edit Customer';

    bsCustomerModal.show();
};

// Create or update customer
createForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const id = document.getElementById('customer_id').value;

    const data = {
        name: createForm.customer_name.value,
        phone: createForm.customer_phone.value,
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

        if (!response.ok) {
            alert(responseData.message || responseData.text || 'An error occurred');
            return;
        }

        if (responseData.status === 'success') {
            alert(responseData.message);
            bsCustomerModal.hide();
            createForm.reset();
            fetchCustomers();
        }

    } catch (error) {
        console.error('Error saving customer:', error);
    }
});

// Delete customer
const deleteCustomer = async (id) => {
    if (!confirm('Are you sure you want to delete this customer?')) return;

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
            alert(responseData.message || responseData.text || 'An error occurred');
            return;
        }

        if (responseData.status === 'success') {
            alert(responseData.message);
            fetchCustomers();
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
if (btnCCexp) btnCCexp.addEventListener('click', openCreateModal);
if (btnCCcol) btnCCcol.addEventListener('click', openCreateModal);

fetchCustomers();

window.customers = {
    openEditModal,
    deleteCustomer
};