


/* =========================================
   1. GENERAL ELEMENTS
========================================= */

const body = document.body;

const sidebar = document.getElementById("sidebar");
const sidebarToggle = document.getElementById("sidebarToggle");
const sidebarClose = document.getElementById("sidebarClose");
const mainContent = document.getElementById("mainContent");

const themeToggle = document.getElementById("themeToggle");

const navLinks = document.querySelectorAll(".nav-link");


/* =========================================
   2. SIDEBAR FUNCTIONALITY
========================================= */

// Toggle sidebar on desktop and mobile
if (sidebarToggle) {

    sidebarToggle.addEventListener("click", () => {

        if (window.innerWidth <= 900) {

            sidebar.classList.toggle("mobile-open");

        } else {

            body.classList.toggle("sidebar-collapsed");

        }

    });

}


// Close sidebar using close button
if (sidebarClose) {

    sidebarClose.addEventListener("click", () => {

        sidebar.classList.remove("mobile-open");

    });

}


// Close sidebar when a navigation link is clicked
navLinks.forEach(link => {

    link.addEventListener("click", () => {

        if (window.innerWidth <= 900) {

            sidebar.classList.remove("mobile-open");

        }

    });

});


// Close mobile sidebar when clicking outside it
document.addEventListener("click", (event) => {

    if (
        window.innerWidth <= 900 &&
        sidebar &&
        sidebarToggle &&
        sidebar.classList.contains("mobile-open") &&
        !sidebar.contains(event.target) &&
        !sidebarToggle.contains(event.target)
    ) {

        sidebar.classList.remove("mobile-open");

    }

});


// Reset sidebar when window is resized
window.addEventListener("resize", () => {

    if (window.innerWidth > 900) {

        sidebar.classList.remove("mobile-open");

    }

});


/* =========================================
   3. DARK MODE FUNCTIONALITY
========================================= */

const savedTheme = localStorage.getItem("supportTheme");

if (savedTheme === "dark") {

    body.classList.add("dark-mode");

}


// Update theme icon
function updateThemeIcon() {

    if (!themeToggle) return;

    const icon = themeToggle.querySelector("i");

    if (!icon) return;

    if (body.classList.contains("dark-mode")) {

        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");

    } else {

        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");

    }

}

updateThemeIcon();


// Toggle theme
if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        body.classList.toggle("dark-mode");

        if (body.classList.contains("dark-mode")) {

            localStorage.setItem("supportTheme", "dark");

        } else {

            localStorage.setItem("supportTheme", "light");

        }

        updateThemeIcon();

    });

}


/* =========================================
   4. MAIN SUPPORT PORTAL SEARCH
========================================= */

const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");


function performSearch() {

    if (!searchInput) return;

    const searchValue = searchInput.value.trim().toLowerCase();

    if (searchValue === "") {

        alert("Please enter something to search for.");

        return;

    }

    const searchableSections = document.querySelectorAll(
        ".service-card, .contact-section, .faq-section, .knowledge-section, .request-section, .tracking-section"
    );

    let foundSection = null;

    searchableSections.forEach(section => {

        if (!foundSection) {

            const sectionText = section.innerText.toLowerCase();

            if (sectionText.includes(searchValue)) {

                foundSection = section;

            }

        }

    });

    if (foundSection) {

        foundSection.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        foundSection.style.outline = "2px solid #C62828";

        setTimeout(() => {

            foundSection.style.outline = "";

        }, 2000);

    } else {

        alert("No matching information was found. Try another search.");

    }

}


if (searchButton) {

    searchButton.addEventListener("click", performSearch);

}


if (searchInput) {

    searchInput.addEventListener("keydown", event => {

        if (event.key === "Enter") {

            performSearch();

        }

    });

}


/* =========================================
   5. ACTIVE SIDEBAR NAVIGATION
========================================= */

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item => {

            item.classList.remove("active");

        });

        link.classList.add("active");

    });

});


/* =========================================
   6. CONTACT SUPPORT FORM
========================================= */

const supportForm = document.getElementById("supportForm");

const formSuccess = document.getElementById("formSuccess");

const sendAnother = document.getElementById("sendAnother");


if (supportForm && formSuccess) {

    supportForm.addEventListener("submit", event => {

        event.preventDefault();

        const customerName =
            document.getElementById("customerName").value;

        const customerEmail =
            document.getElementById("customerEmail").value;

        const issueCategory =
            document.getElementById("issueCategory").value;

        const subject =
            document.getElementById("subject").value;

        const message =
            document.getElementById("message").value;


        // Collect form information for testing
        const contactDetails = {

            name: customerName,
            email: customerEmail,
            category: issueCategory,
            subject: subject,
            message: message

        };


        console.log("New Contact Enquiry:", contactDetails);


        // Hide form and display success message
        supportForm.style.display = "none";

        formSuccess.style.display = "block";

    });

}


// Submit another contact enquiry
if (sendAnother && supportForm && formSuccess) {

    sendAnother.addEventListener("click", () => {

        supportForm.reset();

        formSuccess.style.display = "none";

        supportForm.style.display = "block";

    });

}


/* =========================================
   7. FAQ FUNCTIONALITY
========================================= */

const faqItems = document.querySelectorAll(".faq-item");

const faqQuestions = document.querySelectorAll(".faq-question");

const faqCategories = document.querySelectorAll(".faq-category");

const faqSearch = document.getElementById("faqSearch");

const faqNoResults = document.getElementById("faqNoResults");


let selectedCategory = "all";


// Open and close FAQ answers
faqQuestions.forEach(question => {

    question.addEventListener("click", () => {

        const currentItem = question.closest(".faq-item");

        const isAlreadyOpen =
            currentItem.classList.contains("active");


        // Close all other questions
        faqItems.forEach(item => {

            item.classList.remove("active");

        });


        // Open the selected question if it was previously closed
        if (!isAlreadyOpen) {

            currentItem.classList.add("active");

        }

    });

});


// Filter FAQ questions
function filterFAQs() {

    if (!faqSearch) return;

    const searchValue =
        faqSearch.value.trim().toLowerCase();

    let visibleCount = 0;


    faqItems.forEach(item => {

        const category = item.dataset.category;

        const questionText =
            item.querySelector(".faq-question").innerText.toLowerCase();

        const answerText =
            item.querySelector(".faq-answer").innerText.toLowerCase();


        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;


        const matchesSearch =
            questionText.includes(searchValue) ||
            answerText.includes(searchValue);


        if (matchesCategory && matchesSearch) {

            item.classList.remove("hidden");

            visibleCount++;

        } else {

            item.classList.add("hidden");

            item.classList.remove("active");

        }

    });


    if (faqNoResults) {

        if (visibleCount === 0) {

            faqNoResults.classList.add("show");

        } else {

            faqNoResults.classList.remove("show");

        }

    }

}


// FAQ category buttons
faqCategories.forEach(button => {

    button.addEventListener("click", () => {

        faqCategories.forEach(category => {

            category.classList.remove("active");

        });


        button.classList.add("active");


        selectedCategory = button.dataset.category;


        filterFAQs();

    });

});


// FAQ search
if (faqSearch) {

    faqSearch.addEventListener("input", filterFAQs);

}


/* =========================================
   8. KNOWLEDGE BASE FUNCTIONALITY
========================================= */

const knowledgeSearch =
    document.getElementById("knowledgeSearch");

const knowledgeCards =
    document.querySelectorAll(".knowledge-card");

const knowledgeFilters =
    document.querySelectorAll(".knowledge-filter");

const knowledgeGrid =
    document.getElementById("knowledgeGrid");

const knowledgeNoResults =
    document.getElementById("knowledgeNoResults");

const articleView =
    document.getElementById("articleView");

const articleContent =
    document.getElementById("articleContent");

const backToArticles =
    document.getElementById("backToArticles");

const feedbackButtons =
    document.querySelectorAll(".feedback-button");

const feedbackMessage =
    document.getElementById("feedbackMessage");


let activeKnowledgeCategory = "all";


// Knowledge Base articles
const knowledgeArticles = {

    "getting-started": {

        category: "GETTING STARTED",

        title: "How to use the support portal",

        content: `
            <p>Welcome to our customer support portal. This platform helps you find answers and get assistance when you need it.</p>

            <h3>Explore the support portal</h3>

            <ul>
                <li><strong>Knowledge Base:</strong> Browse helpful articles and guides.</li>
                <li><strong>FAQs:</strong> Find answers to frequently asked questions.</li>
                <li><strong>Contact Support:</strong> Send a message to our support team.</li>
                <li><strong>Submit a Request:</strong> Tell us about an issue that needs attention.</li>
            </ul>

            <h3>Getting help</h3>

            <p>Start by searching the Knowledge Base. If you cannot find the information you need, use the Contact Support form to reach our team.</p>
        `

    },


    "finding-help": {

        category: "GETTING STARTED",

        title: "Finding help quickly",

        content: `
            <p>You can find information quickly by using the search tools available on this portal.</p>

            <h3>Use the Knowledge Base search</h3>

            <p>Enter a word or phrase related to your problem. For example, you could search for "account", "password" or "technical issue".</p>

            <h3>Browse by category</h3>

            <p>If you are not sure what to search for, select a category to see articles related to that topic.</p>

            <h3>Still need assistance?</h3>

            <p>If the available articles do not solve your problem, contact our support team through the Contact Support section.</p>
        `

    },


    "account-information": {

        category: "ACCOUNT & ACCESS",

        title: "Updating your account information",

        content: `
            <p>If your account information needs to be changed, contact the appropriate support team for assistance.</p>

            <h3>Information you may need</h3>

            <ul>
                <li>Your registered name.</li>
                <li>Your account email address or username.</li>
                <li>A clear explanation of the information you want updated.</li>
            </ul>

            <h3>Important</h3>

            <p>Never share your password or other confidential login details when requesting an account update.</p>
        `

    },


    "account-access": {

        category: "ACCOUNT & ACCESS",

        title: "What to do if you cannot access your account",

        content: `
            <p>If you are unable to access your account, try these steps first.</p>

            <h3>Steps to try</h3>

            <ol>
                <li>Check that your username or email address is correct.</li>
                <li>Check that your password has been entered correctly.</li>
                <li>If a password reset option is available, use it.</li>
                <li>Try accessing your account using another browser.</li>
            </ol>

            <h3>Still unable to log in?</h3>

            <p>Contact our support team and explain what happens when you attempt to sign in. Do not send your password.</p>
        `

    },


    "troubleshooting": {

        category: "TECHNICAL SUPPORT",

        title: "Troubleshooting common technical problems",

        content: `
            <p>Some technical problems can be resolved with a few simple checks.</p>

            <h3>Try these steps</h3>

            <ol>
                <li>Refresh the page.</li>
                <li>Check that your internet connection is working.</li>
                <li>Close and reopen your browser.</li>
                <li>Clear your browser cache if the problem continues.</li>
                <li>Try using another browser or device.</li>
            </ol>

            <h3>If the problem continues</h3>

            <p>Contact our technical support team. Include a description of the problem and any error message you can see.</p>
        `

    },


    "technical-issue": {

        category: "TECHNICAL SUPPORT",

        title: "Reporting a technical issue",

        content: `
            <p>When reporting a technical problem, providing clear information helps the support team understand and investigate it.</p>

            <h3>What to include</h3>

            <ul>
                <li>A clear description of the issue.</li>
                <li>What you were doing when it happened.</li>
                <li>The device and browser you are using.</li>
                <li>Any error message displayed.</li>
                <li>A screenshot, if it helps explain the problem.</li>
            </ul>

            <h3>Submit your report</h3>

            <p>Use the Contact Support form and provide as much relevant information as possible.</p>
        `

    },


    "submit-enquiry": {

        category: "CONTACT & REQUESTS",

        title: "How to submit an enquiry",

        content: `
            <p>You can send an enquiry directly to our support team using the Contact Support form.</p>

            <h3>How to submit your enquiry</h3>

            <ol>
                <li>Open the Contact Support section.</li>
                <li>Enter your name and email address.</li>
                <li>Select the category that best describes your issue.</li>
                <li>Enter a clear subject and explain your enquiry.</li>
                <li>Attach a relevant file if necessary.</li>
                <li>Submit the form.</li>
            </ol>

            <h3>Helpful tip</h3>

            <p>Keep your message clear and include any important details that will help us understand your request.</p>
        `

    },


    "attachments": {

        category: "CONTACT & REQUESTS",

        title: "Attaching screenshots and documents",

        content: `
            <p>Attachments can help our support team understand your enquiry more clearly.</p>

            <h3>What can you attach?</h3>

            <p>You may be able to attach screenshots, images or relevant documents using the attachment field in the Contact Support form.</p>

            <h3>Before attaching a file</h3>

            <ul>
                <li>Make sure the file is relevant to your enquiry.</li>
                <li>Use a clear screenshot where possible.</li>
                <li>Avoid including passwords or confidential information.</li>
            </ul>

            <h3>Submit your enquiry</h3>

            <p>After selecting your attachment, complete the remaining form fields and submit your enquiry.</p>
        `

    }

};


// Filter Knowledge Base articles
function filterKnowledgeArticles() {

    if (!knowledgeSearch) return;

    const searchText =
        knowledgeSearch.value.trim().toLowerCase();

    let visibleArticles = 0;


    knowledgeCards.forEach(card => {

        const category = card.dataset.category;

        const title = card.dataset.title.toLowerCase();

        const description =
            card.querySelector("p").innerText.toLowerCase();


        const matchesCategory =
            activeKnowledgeCategory === "all" ||
            category === activeKnowledgeCategory;


        const matchesSearch =
            title.includes(searchText) ||
            description.includes(searchText);


        if (matchesCategory && matchesSearch) {

            card.style.display = "block";

            visibleArticles++;

        } else {

            card.style.display = "none";

        }

    });


    if (knowledgeNoResults) {

        knowledgeNoResults.classList.toggle(
            "show",
            visibleArticles === 0
        );

    }

}


// Knowledge Base category filters
knowledgeFilters.forEach(button => {

    button.addEventListener("click", () => {

        knowledgeFilters.forEach(filter => {

            filter.classList.remove("active");

        });


        button.classList.add("active");


        activeKnowledgeCategory = button.dataset.category;


        filterKnowledgeArticles();

    });

});


// Knowledge Base search
if (knowledgeSearch) {

    knowledgeSearch.addEventListener("input", filterKnowledgeArticles);

}


// Open an article
knowledgeCards.forEach(card => {

    const readButton = card.querySelector(".read-article");

    readButton.addEventListener("click", () => {

        const articleId = card.dataset.id;

        const article = knowledgeArticles[articleId];

        if (!article) return;


        // Display article content
        articleContent.innerHTML = `
            <span class="knowledge-label">${article.category}</span>

            <h2>${article.title}</h2>

            ${article.content}
        `;


        // Hide article listing elements
        knowledgeGrid.style.display = "none";

        document.querySelector(".knowledge-search").style.display = "none";

        document.querySelector(".knowledge-categories").style.display = "none";

        document.querySelector(".knowledge-heading").style.display = "none";


        knowledgeNoResults.classList.remove("show");


        // Display article view
        articleView.classList.add("show");


        // Reset feedback buttons
        feedbackMessage.textContent = "";

        feedbackButtons.forEach(button => {

            button.classList.remove("selected");

        });


        articleView.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    });

});


// Return to Knowledge Base articles
if (backToArticles) {

    backToArticles.addEventListener("click", () => {

        articleView.classList.remove("show");


        knowledgeGrid.style.display = "grid";

        document.querySelector(".knowledge-search").style.display = "flex";

        document.querySelector(".knowledge-categories").style.display = "flex";

        document.querySelector(".knowledge-heading").style.display = "block";


        filterKnowledgeArticles();


        document.getElementById("knowledge").scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    });

}


// Knowledge Base feedback
feedbackButtons.forEach(button => {

    button.addEventListener("click", () => {

        feedbackButtons.forEach(item => {

            item.classList.remove("selected");

        });


        button.classList.add("selected");


        if (button.dataset.feedback === "yes") {

            feedbackMessage.textContent =
                "Thank you! We're glad this article helped.";

        } else {

            feedbackMessage.textContent =
                "Thank you for your feedback. We'll work on improving this article.";

        }

    });

});


/* =========================================
   9. SUBMIT A REQUEST FUNCTIONALITY
========================================= */

const requestForm = document.getElementById("requestForm");

const requestSuccess = document.getElementById("requestSuccess");

const submitAnotherRequest =
    document.getElementById("submitAnotherRequest");

const generatedReference =
    document.getElementById("generatedReference");


if (requestForm && requestSuccess) {

    requestForm.addEventListener("submit", event => {

        event.preventDefault();


        // Generate request reference number
        const referenceNumber =
            "REQ-" + Date.now().toString().slice(-8);


        // Collect request information
        const newRequest = {

            reference: referenceNumber,

            name: document.getElementById("requestName").value,

            email: document
                .getElementById("requestEmail")
                .value
                .trim()
                .toLowerCase(),

            category: document.getElementById("requestCategory").value,

            priority: document.getElementById("requestPriority").value,

            subject: document.getElementById("requestSubject").value,

            description: document.getElementById("requestDescription").value,

            date: new Date().toLocaleDateString(),

            status: "Pending"

        };


        // Retrieve existing requests
        const savedRequests =
            JSON.parse(localStorage.getItem("supportRequests")) || [];


        // Add new request
        savedRequests.push(newRequest);


        // Save requests in browser storage
        localStorage.setItem(
            "supportRequests",
            JSON.stringify(savedRequests)
        );


        // Display reference number
        if (generatedReference) {

            generatedReference.textContent = referenceNumber;

        }


        // Show success message
        requestForm.style.display = "none";

        requestSuccess.style.display = "block";


        requestSuccess.scrollIntoView({

            behavior: "smooth",

            block: "center"

        });

    });

}


// Submit another request
if (submitAnotherRequest && requestForm && requestSuccess) {

    submitAnotherRequest.addEventListener("click", () => {

        requestForm.reset();

        requestSuccess.style.display = "none";

        requestForm.style.display = "block";


        requestForm.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    });

}


/* =========================================
   10. REQUEST TRACKING FUNCTIONALITY
========================================= */

const trackingForm = document.getElementById("trackingForm");

const trackingResult = document.getElementById("trackingResult");

const trackingError = document.getElementById("trackingError");


if (trackingForm) {

    trackingForm.addEventListener("submit", event => {

        event.preventDefault();


        // Get visitor input
        const enteredReference = document
            .getElementById("trackingReference")
            .value
            .trim()
            .toUpperCase();


        const enteredEmail = document
            .getElementById("trackingEmail")
            .value
            .trim()
            .toLowerCase();


        // Retrieve saved requests
        const savedRequests =
            JSON.parse(localStorage.getItem("supportRequests")) || [];


        // Find matching request
        const matchedRequest = savedRequests.find(request => {

            return (

                request.reference.toUpperCase() === enteredReference &&

                request.email.toLowerCase() === enteredEmail

            );

        });


        // Hide previous result and error
        trackingResult.classList.remove("show");

        trackingError.classList.remove("show");


        // If request cannot be found
        if (!matchedRequest) {

            trackingError.classList.add("show");

            return;

        }


        // Display request information
        document.getElementById("resultReference").textContent =
            matchedRequest.reference;

        document.getElementById("resultSubject").textContent =
            matchedRequest.subject;

        document.getElementById("resultCategory").textContent =
            matchedRequest.category;

        document.getElementById("resultPriority").textContent =
            matchedRequest.priority;

        document.getElementById("resultDate").textContent =
            matchedRequest.date;


        // Display request status
        const statusElement =
            document.getElementById("resultStatus");

        statusElement.textContent = matchedRequest.status;

        statusElement.className = "tracking-status";


        // Get progress steps
        const stepSubmitted =
            document.getElementById("stepSubmitted");

        const stepReview =
            document.getElementById("stepReview");

        const stepResolved =
            document.getElementById("stepResolved");


        // Reset progress
        stepSubmitted.classList.add("completed");

        stepReview.classList.remove("completed", "current");

        stepResolved.classList.remove("completed", "current");


        // Update progress based on request status
        if (matchedRequest.status === "Under Review") {

            stepReview.classList.add("current");

            statusElement.classList.add("review");

        }

        else if (matchedRequest.status === "Resolved") {

            stepReview.classList.add("completed");

            stepResolved.classList.add("completed");

            statusElement.classList.add("resolved");

        }


        // Display tracking result
        trackingResult.classList.add("show");


        trackingResult.scrollIntoView({

            behavior: "smooth",

            block: "nearest"

        });

    });

}


/* =========================================
   11. CONTACT SUPPORT SHORTCUTS
========================================= */

const contactButtons = document.querySelectorAll(
    ".contact-button, .floating-support"
);


contactButtons.forEach(button => {

    button.addEventListener("click", event => {

        event.preventDefault();

        const contactSection = document.getElementById("contact");

        if (contactSection) {

            contactSection.scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

        }

    });

});


/* =========================================
   12. INITIAL PAGE SETUP
========================================= */

// Set initial Knowledge Base display
if (knowledgeCards.length > 0) {

    filterKnowledgeArticles();

}


// Set initial FAQ display
if (faqItems.length > 0) {

    filterFAQs();

}


// Confirmation in browser console
console.log("Customer Support Portal JavaScript loaded successfully.");







/* =====================================
   LIVE SEARCH SUGGESTIONS
===================================== */

const mainSearchInput = document.getElementById("searchInput");
const searchSuggestions = document.getElementById("searchSuggestions");

if (mainSearchInput && searchSuggestions) {

    function showSearchSuggestions() {

        const searchTerm = mainSearchInput.value.trim().toLowerCase();

        searchSuggestions.innerHTML = "";

        if (searchTerm.length < 2) {
            searchSuggestions.classList.remove("show");
            return;
        }

        const suggestions = [];

        // SEARCH KNOWLEDGE BASE ARTICLES
        document.querySelectorAll(".knowledge-card").forEach(card => {

            const title = card.querySelector("h3")?.textContent || "";
            const description = card.querySelector("p")?.textContent || "";
            const searchableText = `${title} ${description}`.toLowerCase();

            if (searchableText.includes(searchTerm)) {
                suggestions.push({
                    title: title,
                    icon: "fa-book-open",
                    type: "article",
                    element: card
                });
            }

        });

        // SEARCH FAQ QUESTIONS
        document.querySelectorAll(".faq-item").forEach(item => {

            const question = item.querySelector(".faq-question span")?.textContent || "";
            const answer = item.querySelector(".faq-answer")?.textContent || "";
            const searchableText = `${question} ${answer}`.toLowerCase();

            if (searchableText.includes(searchTerm)) {
                suggestions.push({
                    title: question,
                    icon: "fa-circle-question",
                    type: "faq",
                    element: item
                });
            }

        });

        // SHOW EMPTY MESSAGE
        if (suggestions.length === 0) {

            searchSuggestions.innerHTML = `
                <div class="suggestion-empty">
                    No suggestions found. Try another search.
                </div>
            `;

        } else {

            searchSuggestions.innerHTML = `
                <div class="suggestion-heading">
                    SUGGESTED RESULTS
                </div>
            `;

            suggestions.slice(0, 6).forEach(suggestion => {

                const button = document.createElement("button");

                button.type = "button";
                button.className = "search-suggestion";

                const icon = document.createElement("i");
                icon.className = `fa-solid ${suggestion.icon}`;

                const text = document.createElement("span");
                text.textContent = suggestion.title;

                button.append(icon, text);

                button.addEventListener("click", () => {

                    searchSuggestions.classList.remove("show");

                    if (suggestion.type === "article") {

                        document.getElementById("knowledge")
                            ?.scrollIntoView({ behavior: "smooth" });

                        suggestion.element.querySelector(".read-article")?.click();

                    } else {

                        document.getElementById("faq")
                            ?.scrollIntoView({ behavior: "smooth" });

                        suggestion.element.querySelector(".faq-question")?.click();

                    }

                });

                searchSuggestions.appendChild(button);

            });

        }

        searchSuggestions.classList.add("show");

    }

    mainSearchInput.addEventListener("input", showSearchSuggestions);

    // CLOSE WHEN USER CLICKS OUTSIDE
    document.addEventListener("click", (event) => {

        if (!event.target.closest(".search-wrapper")) {
            searchSuggestions.classList.remove("show");
        }

    });

    // CLOSE WHEN USER PRESSES ESCAPE
    mainSearchInput.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {
            searchSuggestions.classList.remove("show");
        }

    });

}
