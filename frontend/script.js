
const API_URL = "http://localhost:8081/api/library-memberships";

const form = document.getElementById("membershipForm");
const table = document.getElementById("membershipTable");

async function loadMemberships() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load memberships");
        }

        const memberships = await response.json();

        table.innerHTML = "";

        if (memberships.length === 0) {
            table.innerHTML = `
                <tr>
                    <td colspan="10">No membership records found</td>
                </tr>`;
            return;
        }

        memberships.forEach(member => {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${member.membershipId}</td>
                <td>${member.memberName}</td>
                <td>${member.email}</td>
                <td>${member.phone}</td>
                <td>${member.membershipType}</td>
                <td>${member.membershipFee}</td>
                <td>${member.registrationDate}</td>
                <td>${member.expiryDate}</td>
                <td>${member.membershipStatus ? "Active" : "Inactive"}</td>
                <td>
                    <button class="edit-btn"
                        onclick="editMembership(${member.membershipId})">
                        Edit
                    </button>
                    <button class="delete-btn"
                        onclick="deleteMembership(${member.membershipId})">
                        Delete
                    </button>
                </td>
            `;

            table.appendChild(row);
        });

    } catch (error) {
        table.innerHTML = `
            <tr>
                <td colspan="10">Error loading records. Check backend connection.</td>
            </tr>`;
        console.error(error);
    }
}

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const id = document.getElementById("membershipId").value;

    const membership = {
        memberName: document.getElementById("memberName").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        membershipType: document.getElementById("membershipType").value,
        membershipFee: Number(document.getElementById("membershipFee").value),
        registrationDate: document.getElementById("registrationDate").value,
        expiryDate: document.getElementById("expiryDate").value,
        membershipStatus: document.getElementById("membershipStatus").value === "true"
    };

    try {
        const response = await fetch(id ? `${API_URL}/${id}` : API_URL, {
            method: id ? "PUT" : "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(membership)
        });

        if (!response.ok) {
            throw new Error("Unable to save membership");
        }

        alert(id ? "Membership updated successfully!" : "Membership added successfully!");

        resetForm();
        loadMemberships();

    } catch (error) {
        alert("Error saving membership. Check backend connection.");
        console.error(error);
    }
});

async function editMembership(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);

        if (!response.ok) {
            throw new Error("Membership not found");
        }

        const member = await response.json();

        document.getElementById("membershipId").value = member.membershipId;
        document.getElementById("memberName").value = member.memberName;
        document.getElementById("email").value = member.email;
        document.getElementById("phone").value = member.phone;
        document.getElementById("membershipType").value = member.membershipType;
        document.getElementById("membershipFee").value = member.membershipFee;
        document.getElementById("registrationDate").value = member.registrationDate;
        document.getElementById("expiryDate").value = member.expiryDate;
        document.getElementById("membershipStatus").value =
            String(member.membershipStatus);

        document.getElementById("formTitle").textContent = "Update Membership";
        document.getElementById("submitButton").textContent = "Update Membership";
        document.getElementById("cancelButton").hidden = false;

        window.scrollTo({ top: 0, behavior: "smooth" });

    } catch (error) {
        alert("Unable to get membership details.");
        console.error(error);
    }
}

async function deleteMembership(id) {
    if (!confirm("Are you sure you want to delete this membership?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete membership");
        }

        alert("Membership deleted successfully!");
        loadMemberships();

    } catch (error) {
        alert("Error deleting membership.");
        console.error(error);
    }
}

function resetForm() {
    form.reset();

    document.getElementById("membershipId").value = "";
    document.getElementById("formTitle").textContent = "Add New Membership";
    document.getElementById("submitButton").textContent = "Add Membership";
    document.getElementById("cancelButton").hidden = true;
}

loadMemberships();
