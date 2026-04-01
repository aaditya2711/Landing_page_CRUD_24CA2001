const apiUrl = "https://jsonplaceholder.typicode.com/users";
let users = [],
    editIndex = -1;

// FETCH USERS
async function fetchUsers() {
    try {
        const res = await fetch(apiUrl);
        users = await res.json();
        displayUsers();
    } catch (err) { console.log(err); }
}

// DISPLAY USERS
function displayUsers(list = users) {
    const table = document.getElementById("userTable");
    table.innerHTML = "";
    list.forEach((user, index) => {
        table.innerHTML += `
        <tr>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.address?.city || "N/A"}</td>
            <td>
                <button onclick="viewUser(${index})">View</button>
                <button class="edit" onclick="editUser(${index})">Edit</button>
                <button class="delete" onclick="deleteUser(${index})">Delete</button>
            </td>
        </tr>`;
    });
}

// VIEW USER
function viewUser(index) {
    const user = users[index];
    document.getElementById("viewData").innerHTML = `
        <p><b>Name:</b> ${user.name}</p>
        <p><b>Email:</b> ${user.email}</p>
        <p><b>Phone:</b> ${user.phone || "N/A"}</p>
        <p><b>Website:</b> ${user.website || "N/A"}</p>
        <p><b>City:</b> ${user.address?.city || "N/A"}</p>
        <p><b>Company:</b> ${user.company?.name || "N/A"}</p>`;
    document.getElementById("viewModal").style.display = "flex";
}

function closeModal() { document.getElementById("viewModal").style.display = "none"; }

// ADD USER
async function addUser() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    if (!name || !email) { alert("Fill all fields"); return; }

    const newUser = { name, email };
    try {
        const res = await fetch(apiUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newUser)
        });
        const data = await res.json();
        users.push(data);
        displayUsers();
        resetForm();
    } catch (err) { console.log(err); }
}

// EDIT USER
function editUser(index) {
    document.getElementById("name").value = users[index].name;
    document.getElementById("email").value = users[index].email;
    editIndex = index;
    document.getElementById("updateBtn").disabled = false;
    document.getElementById("addBtn").disabled = true;
}

// UPDATE USER
async function updateUser() {
    if (editIndex === -1) { alert("Select user"); return; }
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    if (!name || !email) { alert("Fields cannot be empty"); return; }

    const updatedUser = {...users[editIndex], name, email };
    try {
        await fetch(`${apiUrl}/${users[editIndex].id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedUser)
        });
        users[editIndex] = updatedUser;
        displayUsers();
        resetForm();
    } catch (err) { console.log(err); }
}

// DELETE USER
async function deleteUser(index) {
    if (!confirm("Delete this user?")) return;
    try {
        await fetch(`${apiUrl}/${users[index].id}`, { method: "DELETE" });
        users.splice(index, 1);
        displayUsers();
    } catch (err) { console.log(err); }
}

// RESET FORM
function resetForm() {
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    editIndex = -1;
    document.getElementById("addBtn").disabled = false;
    document.getElementById("updateBtn").disabled = true;
}

// SEARCH USERS
function searchUser() {
    const query = document.getElementById("searchInput").value.toLowerCase();
    const filtered = users.filter(u => u.name.toLowerCase().includes(query) || u.email.toLowerCase().includes(query));
    displayUsers(filtered);
}

// INITIAL LOAD
fetchUsers();