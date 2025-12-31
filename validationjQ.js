// ===== FORM VALIDATION & CLIENT-SIDE CREDENTIAL STORAGE (jQuery) =====

let storedCredentials = [];

/* ===== STORAGE HANDLING ===== */
function loadCredentialsFromStorage() {
    const stored = localStorage.getItem("veloceCredentials");
    if (stored) {
        storedCredentials = JSON.parse(stored);
        console.log("Credentials loaded:", storedCredentials);
    }
}

function saveCredentialsToStorage() {
    localStorage.setItem("veloceCredentials", JSON.stringify(storedCredentials));
    console.log("Credentials saved");
}

/* ===== VALIDATION FUNCTIONS ===== */
function validateName(name) {
    const trimmed = $.trim(name);
    if (!trimmed) return { valid: false, message: "Name is required" };
    if (trimmed.length < 2) return { valid: false, message: "Name must be at least 2 characters" };
    if (!/^[a-zA-Z\s]*$/.test(trimmed)) {
        return { valid: false, message: "Name can only contain letters and spaces" };
    }
    return { valid: true, message: "" };
}

function validateEmail(email) {
    const trimmed = $.trim(email);
    if (!trimmed) return { valid: false, message: "Email is required" };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        return { valid: false, message: "Please enter a valid email address" };
    }
    return { valid: true, message: "" };
}

function validateSubject(subject) {
    const trimmed = $.trim(subject);
    if (!trimmed) return { valid: false, message: "Subject is required" };
    if (trimmed.length < 3) return { valid: false, message: "Subject must be at least 3 characters" };
    return { valid: true, message: "" };
}

function validateMessage(message) {
    const trimmed = $.trim(message);
    if (!trimmed) return { valid: false, message: "Message is required" };
    if (trimmed.length < 10) return { valid: false, message: "Message must be at least 10 characters" };
    return { valid: true, message: "" };
}

/* ===== ERROR DISPLAY ===== */
function showError(fieldId, message) {
    const $field = $("#" + fieldId);
    const errorId = fieldId + "-error";

    let $error = $("#" + errorId);
    if (!$error.length) {
        $error = $("<span>", {
            id: errorId,
            css: {
                color: "rgb(255, 84, 89)",
                fontSize: "12px",
                display: "block",
                marginTop: "4px"
            }
        }).appendTo($field.parent());
    }

    $error.text(message);
    $field.css({ borderColor: "rgb(255, 84, 89)", borderWidth: "2px" });
}

function clearError(fieldId) {
    $("#" + fieldId + "-error").text("");
    $("#" + fieldId).css({ borderColor: "", borderWidth: "" });
}

/* ===== FORM SUBMISSION ===== */
function handleFormSubmit(e) {
    e.preventDefault();

    const name = $("#name").val();
    const email = $("#email").val();
    const subject = $("#subject").val();
    const message = $("#message").val();

    clearError("name");
    clearError("email");
    clearError("subject");
    clearError("message");

    const validations = [
        { id: "name", result: validateName(name) },
        { id: "email", result: validateEmail(email) },
        { id: "subject", result: validateSubject(subject) },
        { id: "message", result: validateMessage(message) }
    ];

    let isValid = true;
    validations.forEach(v => {
        if (!v.result.valid) {
            showError(v.id, v.result.message);
            isValid = false;
        }
    });

    if (!isValid) return;

    const credential = {
        name: $.trim(name),
        email: $.trim(email),
        subject: $.trim(subject),
        message: $.trim(message),
        timestamp: new Date().toLocaleString()
    };

    storedCredentials.push(credential);
    saveCredentialsToStorage();

    alert(
        `✅ Form submitted successfully!\n\nName: ${credential.name}\nEmail: ${credential.email}`
    );

    $("#contactForm")[0].reset();
    console.log("All stored credentials:", storedCredentials);
}

/* ===== REAL-TIME VALIDATION ===== */
function setupRealtimeValidation() {
    $("#name").on("input", function () {
        if (validateName(this.value).valid) clearError("name");
    });

    $("#email").on("input", function () {
        if (validateEmail(this.value).valid) clearError("email");
    });

    $("#subject").on("input", function () {
        if (validateSubject(this.value).valid) clearError("subject");
    });

    $("#message").on("input", function () {
        if (validateMessage(this.value).valid) clearError("message");
    });
}

/* ===== INITIALIZATION ===== */
$(document).ready(function () {
    loadCredentialsFromStorage();
    $("#contactForm").on("submit", handleFormSubmit);
    setupRealtimeValidation();
    console.log("jQuery form validation initialized");
});
/* ===== EXPORT CREDENTIALS TO CSV (jQuery) ===== */

function convertToCSV(data) {
    if (!data.length) return "";

    const headers = Object.keys(data[0]);
    const rows = data.map(obj =>
        headers.map(h => `"${String(obj[h]).replace(/"/g, '""')}"`).join(",")
    );

    return [headers.join(","), ...rows].join("\n");
}

function exportCredentialsToCSV() {
    if (!storedCredentials.length) {
        alert("⚠️ No credentials available to export.");
        return;
    }

    const csvContent = convertToCSV(storedCredentials);
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const $link = $("<a>")
        .attr("href", url)
        .attr("download", "veloce_credentials.csv")
        .appendTo("body");

    $link[0].click();
    $link.remove();
    URL.revokeObjectURL(url);
}

$(document).ready(function () {
    $("#exportCSV").on("click", exportCredentialsToCSV);
});
