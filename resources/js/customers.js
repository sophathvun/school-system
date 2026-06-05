const csrfToken = document.querySelector('meta[name="csrf-token"]').getAttribute('content');

const customerTable = document.getElementById('customerTable');
const createFrom = document.getElementById('createCustomerForm');
const customerModal = document.getElementById('createCustomerModal');

const closeButton = customerModal.querySelector('[data-bs-dismiss="modal"]');
const modalTitle = document.getElementById('customerModalTitle');


document.addEventListener('DOMContentLoaded', () => {
    const btnCCexp = document.getElementById('btnNewCustomerExp');
    const btnCCcol = document.getElementById('btnNewCustomerCol');

    const resetForCreate = () => {
        if (modalTitle) modalTitle.textContent = 'Add New Customer';
    };

    if (btnCCexp) btnCCexp.addEventListener('click', resetForCreate);
    if (btnCCcol) btnCCcol.addEventListener('click', resetForCreate);
});

const createCustomer = async () => {
    const customerName = createFrom.customer_name.value;
    const phone = createFrom.customer_phone.value;
    const data = {
        name: customerName,
        phone: phone,
    }
    try {
        const response = await fetch('/customers/store', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRF-TOKEN': csrfToken,
            },
            body: JSON.stringify(data)
        });

        const responseData = await response.json();

        if (responseData.status === 'success') {
            alert(responseData.message);
            fetchCustomers();
            createFrom.reset();
            closeButton.click();
        }
    } catch (error) { console.error('Error adding customer:', error); }
}


const fetchCustomers = async () => {
    let row = '';
    try {
        const response = await fetch('/customers/fetch');
        const customers = await response.json();

        customers.forEach((customer, index) => {
            const formattedPhone = formatPhoneNumber(customer.phone);
            row += `
            <tr>
                <td>${index + 1}</td>
                <td>${customer.name}</td>
                <td>${formattedPhone}</td>
                <td>
                    <button class="btn btn-primary btn-sm btn-edit">Edit</button>
                    <button class="btn btn-danger btn-sm btn-delete">Delete</button>
                </td>
            </tr>`;
        });
        customerTable.innerHTML = row;

    } catch (error) {
        console.error('Error fetching customers:', error);
    }
}

const formatPhoneNumber = (phoneInput) => {
    if (!phoneInput) return '';

    let phoneStr = phoneInput.toString().replace(/\s+/g, '').trim();

    phoneStr = '0' + phoneStr;

    if (phoneStr.length === 9) {
        return phoneStr.replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3');
    }

    if (phoneStr.length === 10) {
        return phoneStr.replace(/(\d{3})(\d{3})(\d{4})/, '$1 $2 $3');
    }

    return phoneStr;
};

createFrom.addEventListener('submit', (e) => {
    e.preventDefault();
    createCustomer();
});

fetchCustomers();