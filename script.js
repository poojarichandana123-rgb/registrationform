
const form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const dob = document.getElementById("dob").value;
    const gender = document.getElementById("gender").value;
    const department = document.getElementById("department").value;
    const address = document.getElementById("address").value.trim();

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Enter a valid 10-digit phone number");
        return;
    }

    const details = [
        ["Name", name],
        ["Email", email],
        ["Phone", phone],
        ["Date of Birth", dob],
        ["Gender", gender],
        ["Department", department],
        ["Address", address]
    ];

    const output = document.getElementById("details");
    output.replaceChildren();

    details.forEach(function(item) {
        const p = document.createElement("p");
        const strong = document.createElement("strong");

        strong.textContent = item[0] + ": ";
        p.appendChild(strong);
        p.appendChild(document.createTextNode(item[1]));

        output.appendChild(p);
    });

    document.getElementById("result").hidden = false;

    document.getElementById("result").scrollIntoView({
        behavior: "smooth"
    });
});

form.addEventListener("reset", function() {
    document.getElementById("result").hidden = true;
    document.getElementById("details").replaceChildren();
});