// Pagination
export const renderPagination = (res, selector, perPageSelector, fetchFun) => {
    const container = document.getElementById(selector);
    const perPage = document.getElementById(perPageSelector).value;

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

            fetchFun(page, perPage);
        });
    });
};

// Page information
export const renderPageInfo = (res) => {
    const container = document.getElementById("pageInfor-container");
    let html = `
            <p class="m-0 text-secondary">Showing <strong>${res.from} to ${res.to}</strong> of <strong>${res.total} entries</strong></p>
    `;
    container.innerHTML = html;
};
