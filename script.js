// script.js
const form = document.getElementById("registerForm");
const responseMsg = document.getElementById("responseMsg");

form.addEventListener("submit", async (e) => {
    e.preventDefault(); // prevent default form submission

    // Collect form data
    const userData = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        password: document.getElementById("password").value,
        confirm: document.getElementById("confirm").value,
    };

    // Optional: check password confirmation
    if (userData.password !== userData.confirm) {
        responseMsg.textContent = "❌ Passwords do not match!";
        responseMsg.style.color = "red";
        return;
    }

    // Send data to server as JSON
    try {
        const res = await fetch("http://localhost:5000/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(userData)
        });

        const result = await res.json();
        responseMsg.textContent = result.message;
        responseMsg.style.color = res.ok ? "green" : "red";

        if (res.ok) form.reset(); // clear form on success
    } catch (err) {
        console.error(err);
        responseMsg.textContent = "❌ Error connecting to server.";
        responseMsg.style.color = "red";
    }
});
