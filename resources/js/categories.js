const categoriesTable = document.getElementById("categoriesTable");
const createForm = document.getElementById("createCategoryForm");
const csrfToken = document
    .querySelector('meta[name="csrf-token"]')
    .getAttribute("content");

const createCategory = async () => {
    const categoryName = createForm.category_name.value;
    const description = createForm.description.value;
    const status = createForm.status.value;

    const data = {
        category_name: categoryName,
        description: description,
        status: status,
    };

    try {
        const response = await fetch("/categories/store", {
            method: "POST",
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
                "X-CSRF-TOKEN": csrfToken,
            },
            body: JSON.stringify(data),
        });
        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Request failed ${response.status}: ${errorText}`);
        }
        const responseData = await response.json();
        if (responseData.status === "success") {
            alert(responseData.message);
            createForm.reset();
            fetchCategories();
        } else {
            alert(responseData.message || "Unexpected response from server");
        }
    } catch (error) {
        console.error("Error creating category:", error);
    }
};

const fetchCategories = async () => {
    let row = "";
    try {
        const response = await fetch("/categories/fetch");
        const categories = await response.json();

        categories.forEach((category, index) => {
            row += `
            <tr>
                <td>${index + 1}</td>
                <td>${category.category_name}</td>
                <td>${category.description}</td>
                <td>${category.status ? "Active" : "Inactive"}</td>
                <td>
                    <a href="#" class="btn btn-primary btn-sm"><i class="ti ti-pencil icon"></i> Edit</a>
                    <a href="#" class="btn btn-danger btn-sm"><i class="ti ti-trash icon"></i>Delete</a>
                </td>
            </tr>`;
        });
        categoriesTable.innerHTML = row;
    } catch (error) {
        console.error("Error fetching categories:", error);
    }
};

createForm.addEventListener("submit", (e) => {
    e.preventDefault();
    createCategory();
});

fetchCategories();
