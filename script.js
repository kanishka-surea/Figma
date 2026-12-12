
document.getElementById("eventForm").addEventListener("submit", function(e) {
    e.preventDefault();

    document.getElementById("message").textContent =
        "Registration Successful! Thank you.";

    this.reset();
});
