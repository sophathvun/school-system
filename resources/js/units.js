const unitsTable = document.getElementById('unitsTable');
const createFrom = document.getElementById('createUnitForm');
const csrfToken = document.querySelector('meta[name="csrf-token"]').getAttribute('content');

const createUnit = async () => {
    const unitName = createFrom.unit_name.value;
    const description = createFrom.description.value;
    const status = createFrom.status.value;

    const data = {
        unit_name: unitName,
        description: description,
        status: status,
    }

   try {
    const response = await fetch('/units/store', {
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
    }
   } catch (error) {
    console.error('Error creating unit:', error);
   }
}

const fetchUnits = async () => {
    
    let row = '';
    try {
        const response = await fetch('/units/fetch');
        const units = await response.json();
        
        units.forEach((unit, index) => {
            row += `
            <tr>
                <td>${index + 1}</td>
                <td>${unit.unit_name}</td>
                <td>${unit.description}</td>
                <td>${unit.status ? 'Active' : 'Inactive'}</td>
                <td>
                    <a href="#" class="btn btn-primary btn-sm">Edit</a>
                    <a href="#" class="btn btn-danger btn-sm">Delete</a>
                </td>
            </tr>`;
        });
        unitsTable.innerHTML = row;
    } catch (error) {
        console.error('Error fetching units:', error);
    }
}

createFrom.addEventListener('submit', (e) => {
    e.preventDefault();
    createUnit();
});

fetchUnits();