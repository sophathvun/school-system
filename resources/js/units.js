const csrfToken = document.querySelector('meta[name="csrf-token"]').getAttribute('content');

// DOM Elements
const unitsTable = document.getElementById('unitsTable');
const unitForm = document.getElementById('unitForm');
const modalElement = document.getElementById('unitModal');
const modalTitle = document.getElementById('modalTitle');
const submitBtn = document.getElementById('submitBtn');

// Action buttons
const btnNewUnit = document.getElementById('btnNewUnit');
const btnNewUnitMobile = document.getElementById('btnNewUnitMobile');

// Initialize modal
const bsModal = new bootstrap.Modal(modalElement);

// Store all units in memory
let allUnits = [];

//---- Fetch All Units ----//
const fetchUnits = async () => {
    
    let row = '';
    try {
        const response = await fetch('/units/fetch');
        allUnits = await response.json();
        
        allUnits.forEach((unit, index) => {
            row += `
            <tr>
                <td>${index + 1}</td>
                <td>${unit.unit_name}</td>
                <td>${unit.description}</td>
                <td>${unit.status ? 'Active' : 'Inactive'}</td>
                <td>
                    <button onclick="units.openEditModal(${unit.id})" class="btn btn-primary btn-sm"><i class="ti ti-pencil icon"></i>Edit</button>
                    <button onclick="units.deleteUnit(${unit.id})" class="btn btn-danger btn-sm"><i class="ti ti-trash icon"></i>Delete</button>                
                </td>
            </tr>`;
        });
        unitsTable.innerHTML = row;
    } catch (error) {
        console.error('Error fetching units:', error);
    }
}

// --- Open create unit modal --- //
const openCreateModal = () => {
    unitForm.reset();
    document.getElementById('unit_id').value = '';
    modalTitle.textContent = 'Create Unit';
    submitBtn.textContent = 'Create';
    bsModal.show();
}

// --- Open edit unit modal --- //
const openEditModal = (unitId) => {
    // Find unit data inside the allUnits array
    const unit = allUnits.find(u => u.id === unitId);
    if (!unit) return;

    // Fill form with unit data
    document.getElementById('unit_id').value = unit.id;
    unitForm.unit_name.value = unit.unit_name;
    unitForm.description.value = unit.description;
    unitForm.status.value = unit.status;

    modalTitle.textContent = 'Edit Unit';
    submitBtn.textContent = 'Update';
    bsModal.show();
}

// --- Create and update unit --- //
unitForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('unit_id').value;
    const unitName = unitForm.unit_name.value;
    const description = unitForm.description.value;
    const status = unitForm.status.value;

    const data = {
        unit_name: unitName,
        description: description,
        status: status,
    }

    const url = id ? `/units/update/${id}` : '/units/store';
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
    if(!response.ok) {
        const errorMessage = responseData.text || 'An error occurred';
        alert(errorMessage);
        return;
    }
    if (responseData.status === 'success') {
        alert(responseData.message);
        bsModal.hide();
        fetchUnits();
    }
   } catch (error) {
    console.error('Error creating unit:', error);
   }
});

// --- Delete unit --- //
const deleteUnit = async (id) =>{
    if(confirm('Are you sure you want to delete this unit?')) {
        try {
            const response = await fetch(`/units/delete/${id}`,{
            method: 'DELETE',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
                'X-CSRF-TOKEN': csrfToken,
            },
        })
        const responseData = await response.json();
        if(!response.ok) {
            const errorMessage = responseData.text || 'An error occurred';
            alert(errorMessage);
            return;
        }
        if (responseData.status === 'success') {
            alert(responseData.message);
            fetchUnits();
        }
        } catch (error) {
            console.error('Error creating unit:', error);
        }
    }
}


btnNewUnit.addEventListener('click', openCreateModal);

fetchUnits();

window.units = {
    openEditModal,
    deleteUnit
};