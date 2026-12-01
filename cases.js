
/* =========================================
   1. SAMPLE CASE DATA
========================================= */


/* =========================================
   1. SAMPLE CASE DATA + SUBMITTED CASES
========================================= */

const sampleCases = [
    {
        id: "CASE-1001",
        customer: "John Smith",
        subject: "Unable to access account",
        category: "Account",
        priority: "High",
        status: "Open",
        date: "2026-11-20",
        description: "Customer is unable to access their account."
    },
    {
        id: "CASE-1002",
        customer: "Mary Johnson",
        subject: "Payment was not processed",
        category: "Billing",
        priority: "Medium",
        status: "In Progress",
        date: "2026-11-21",
        description: "Customer reports that their payment was not processed."
    },
    {
        id: "CASE-1003",
        customer: "David Williams",
        subject: "Incorrect transaction details",
        category: "Dispute",
        priority: "High",
        status: "Resolved",
        date: "2026-11-19",
        description: "Customer reported incorrect transaction details."
    },
    {
        id: "CASE-1004",
        customer: "Sarah Brown",
        subject: "Request for account update",
        category: "Account",
        priority: "Low",
        status: "Open",
        date: "2026-11-22",
        description: "Customer requested an update to their account."
    },
    {
        id: "CASE-1005",
        customer: "Michael Davis",
        subject: "Refund is taking too long",
        category: "Billing",
        priority: "Medium",
        status: "In Progress",
        date: "2026-11-23",
        description: "Customer is waiting for a refund."
    },
    {
        id: "CASE-1006",
        customer: "Grace Taylor",
        subject: "Suspicious transaction",
        category: "Dispute",
        priority: "Critical",
        status: "Open",
        date: "2026-11-24",
        description: "Customer reported a suspicious transaction."
    }
];

// Load submitted cases from localStorage
const submittedCases = JSON.parse(
    localStorage.getItem("supporthub-cases")
) || [];

// Combine sample cases and submitted cases
let casesData = [...submittedCases, ...sampleCases];



/* =========================================
   2. ELEMENT SELECTOR
========================================= */

const $ = (id) => document.getElementById(id);


/* =========================================
   3. HTML ESCAPE
========================================= */

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}


/* =========================================
   4. DISPLAY CASES
========================================= */

function displayCases() {
    const tableBody = $("casesTableBody");
    if (!tableBody) return;

    const searchTerm = $("caseSearch")?.value.toLowerCase() || "";
    const statusFilter = $("caseStatusFilter")?.value || "all";
    const priorityFilter = $("casePriorityFilter")?.value || "all";

    const filteredCases = casesData.filter(caseItem => {
        const matchesSearch =
            caseItem.id.toLowerCase().includes(searchTerm) ||
            caseItem.customer.toLowerCase().includes(searchTerm) ||
            caseItem.subject.toLowerCase().includes(searchTerm);

        const matchesStatus =
            statusFilter === "all" ||
            caseItem.status.toLowerCase().replace(" ", "-") === statusFilter.toLowerCase();

        const matchesPriority =
            priorityFilter === "all" ||
            caseItem.priority.toLowerCase() === priorityFilter.toLowerCase();

        return matchesSearch && matchesStatus && matchesPriority;
    });

    tableBody.innerHTML = "";

    if (filteredCases.length === 0) {
        $("casesEmptyState")?.classList.remove("hidden");
        updateCaseStats();
        return;
    }

    $("casesEmptyState")?.classList.add("hidden");

    filteredCases.forEach(caseItem => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHTML(caseItem.id)}</td>
            <td>${escapeHTML(caseItem.customer)}</td>
            <td>${escapeHTML(caseItem.subject)}</td>
            <td>${escapeHTML(caseItem.category)}</td>

            <td>
                <span class="priority-badge ${caseItem.priority.toLowerCase()}">
                    ${escapeHTML(caseItem.priority)}
                </span>
            </td>

            <td>
                <span class="status-badge ${caseItem.status.toLowerCase().replace(" ", "-")}">
                    ${escapeHTML(caseItem.status)}
                </span>
            </td>

            <td>${escapeHTML(caseItem.date)}</td>

            <td>
                <div class="case-action-buttons">

                    <button
                        class="view-case-button"
                        data-case-id="${escapeHTML(caseItem.id)}"
                        type="button"
                    >
                        <i class="fa-solid fa-eye"></i>
                        View
                    </button>

                    <button
                        class="delete-case-button"
                        data-case-id="${escapeHTML(caseItem.id)}"
                        type="button"
                        title="Delete case"
                    >
                        <i class="fa-solid fa-trash"></i>
                    </button>

                </div>
            </td>
        `;

        tableBody.appendChild(row);
    });

    updateCaseStats();
}


/* =========================================
   5. UPDATE CASE STATISTICS
========================================= */

function updateCaseStats() {
    if ($("totalCases")) {
        $("totalCases").textContent = casesData.length;
    }

    if ($("openCases")) {
        $("openCases").textContent =
            casesData.filter(item => item.status === "Open").length;
    }

    if ($("progressCases")) {
        $("progressCases").textContent =
            casesData.filter(item => item.status === "In Progress").length;
    }

    if ($("resolvedCases")) {
        $("resolvedCases").textContent =
            casesData.filter(item => item.status === "Resolved").length;
    }
}


/* =========================================
   6. CASE DETAILS MODAL
========================================= */

function openCaseModal(caseItem) {
    if (!caseItem) return;

    $("modalCaseTitle").textContent = caseItem.subject;
    $("modalCaseId").textContent = caseItem.id;
    $("modalCustomer").textContent = caseItem.customer;
    $("modalCustomerEmail").textContent = caseItem.email || "Not provided";
    $("modalCategory").textContent = caseItem.category;
    $("modalDate").textContent = caseItem.date;
    $("modalPriority").textContent = caseItem.priority;
    $("modalStatus").textContent = caseItem.status;
    $("modalSubject").textContent = caseItem.description || caseItem.subject;
    $("timelineStatusText").textContent = caseItem.status;

    $("caseModal").classList.add("active");
}

function closeCaseModal() {
    $("caseModal")?.classList.remove("active");
}

$("closeCaseModal")?.addEventListener("click", closeCaseModal);
$("closeCaseModalFooter")?.addEventListener("click", closeCaseModal);


/* =========================================
   7. CUSTOM DELETE CONFIRMATION MODAL
========================================= */

let caseToDelete = null;

function openDeleteModal(caseItem) {
    if (!caseItem) return;

    caseToDelete = caseItem.id;

    $("deleteCaseMessage").textContent =
        `Are you sure you want to delete ${caseItem.id} — ${caseItem.subject}?`;

    $("deleteConfirmModal").classList.add("active");
}

function closeDeleteModal() {
    $("deleteConfirmModal")?.classList.remove("active");
    caseToDelete = null;
}


/* Cancel deletion */

$("cancelDelete")?.addEventListener("click", () => {
    closeDeleteModal();
});


/* Confirm deletion */

$("confirmDelete")?.addEventListener("click", () => {
    if (!caseToDelete) return;

    const caseIndex = casesData.findIndex(
        caseItem => caseItem.id === caseToDelete
    );

    if (caseIndex !== -1) {
        casesData.splice(caseIndex, 1);
    }

    closeDeleteModal();
    displayCases();
});


/* =========================================
   8. VIEW AND DELETE BUTTONS
========================================= */

$("casesTableBody")?.addEventListener("click", function(event) {

    const viewButton = event.target.closest(".view-case-button");

    if (viewButton) {
        const selectedCase = casesData.find(
            caseItem => caseItem.id === viewButton.dataset.caseId
        );

        openCaseModal(selectedCase);
        return;
    }

    const deleteButton = event.target.closest(".delete-case-button");

    if (deleteButton) {
        const selectedCase = casesData.find(
            caseItem => caseItem.id === deleteButton.dataset.caseId
        );

        openDeleteModal(selectedCase);
    }

});


/* =========================================
   9. SEARCH AND FILTERS
========================================= */

$("caseSearch")?.addEventListener("input", displayCases);

$("caseStatusFilter")?.addEventListener("change", displayCases);

$("casePriorityFilter")?.addEventListener("change", displayCases);



/* =========================================
   10. SIDEBAR CONTROLS
========================================= */

const sidebar = $("sidebar");
const sidebarToggle = $("sidebarToggle");
const sidebarClose = $("sidebarClose");

sidebarToggle?.addEventListener("click", () => {

    if (window.innerWidth <= 768) {
        // Mobile: open and close the sidebar
        sidebar?.classList.toggle("open");
    } else {
        // Desktop: collapse and expand the sidebar
        sidebar?.classList.toggle("collapsed");
    }

});

sidebarClose?.addEventListener("click", () => {
    sidebar?.classList.remove("open");
});



/* =========================================
   11. DARK MODE
========================================= */

const themeToggle = $("themeToggle");

if (localStorage.getItem("supporthub-theme") === "dark") {
    document.body.classList.add("dark-mode");
}

themeToggle?.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    const isDarkMode = document.body.classList.contains("dark-mode");

    localStorage.setItem(
        "supporthub-theme",
        isDarkMode ? "dark" : "light"
    );
});


/* =========================================
   12. NEW CASE BUTTON
========================================= */

$("newCaseButton")?.addEventListener("click", () => {
    window.location.href = "new-case.html";
});

/* =========================================
   13. INITIALIZE PAGE
========================================= */

displayCases();
updateCaseStats();
