const userList = document.getElementById("userList");
const fetchBtn = document.getElementById("fetchBtn");
const errorBox = document.getElementById("errorBox");
const retryBtn = document.getElementById("retryBtn");

async function loadUsers() {
  // Reset display
  userList.innerHTML = `<div class="loader"></div>`;
  errorBox.classList.add("hidden");

  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!res.ok) {
      throw new Error(`HTTP Error: ${res.status}`);
    }

    const data = await res.json();
    renderUsers(data);
  } catch (err) {
    userList.innerHTML = "";
    errorBox.classList.remove("hidden");
    console.error("Fetch error:", err.message);
  }
}

function renderUsers(users) {
  userList.innerHTML = "";
  users.forEach(user => {
    const card = document.createElement("div");
    card.className = "user-card";
    card.innerHTML = `
      <h3>${user.name}</h3>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>Phone:</strong> ${user.phone}</p>
      <p><strong>Address:</strong> ${user.address.street}, ${user.address.city}</p>
    `;
    userList.appendChild(card);
  });
}

// Event listeners
fetchBtn.addEventListener("click", loadUsers);
retryBtn.addEventListener("click", loadUsers);

// Load data automatically on page load
window.addEventListener("DOMContentLoaded", loadUsers);

