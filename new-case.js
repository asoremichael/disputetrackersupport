
const newCaseForm = document.getElementById("newCaseForm");

newCaseForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Get the form values
    const customerName = document.getElementById("customerName").value.trim();
    const customerEmail = document.getElementById("customerEmail").value.trim();
    const customerPhone = document.getElementById("customerPhone").value.trim();
    const subject = document.getElementById("caseSubject").value.trim();
    const category = document.getElementById("caseCategory").value;
    const priority = document.getElementById("casePriority").value;
    const caseSource = document.getElementById("caseSource").value;
    const assignedAgent = document.getElementById("assignedAgent").value.trim();
    const description = document.getElementById("caseDescription").value.trim();

    // Generate a case reference number
    const caseId = "CASE-" + Date.now();

    // Create the new case object
    const newCase = {
        id: caseId,
        customer: customerName,
        email: customerEmail,
        phone: customerPhone,
        subject: subject,
        category: category,
        priority: priority,
        source: caseSource,
        assignedAgent: assignedAgent,
        description: description,
        status: "Open",
        date: new Date().toLocaleDateString()
    };

    // Get existing cases from localStorage
    let savedCases = JSON.parse(localStorage.getItem("supporthub-cases")) || [];

    // Add the new case to the beginning of the list
    savedCases.unshift(newCase);

    // Save updated cases
    localStorage.setItem("supporthub-cases", JSON.stringify(savedCases));

    // Show confirmation
    alert("Case created successfully!\n\nReference: " + caseId);

    // Redirect to the Cases page
    window.location.href = "cases.html";
});
