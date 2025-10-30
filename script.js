const userContainer = document.getElementById("userContainer");
const reloadBtn = document.getElementById("reloadBtn");


const Names = [
  "Ram", "Kumar", "Devi", "Arul", "Karthi",
  "Meena", "Prabhu", "Vani", "Ravi", "Selvi"
];

async function fetchUserData() {
  userContainer.innerHTML = "<p>Loading user data...</p>";

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) throw new Error("Network error");

    const users = await response.json();

  
    users.forEach((user, index) => {
      user.name = Names[index % Names.length];
    });

    displayUsers(users);
  } catch (error) {
    userContainer.innerHTML = `<p style="color:red;">Error fetching data. Please check your connection.</p>`;
  }
}

function displayUsers(users) {
  userContainer.innerHTML = "";
  users.forEach(user => {
    const card = document.createElement("div");
    card.classList.add("user-card");
    card.innerHTML = `
      <h3>${user.name}</h3>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>Address:</strong> ${user.address.street}, ${user.address.city}</p>
    `;
    userContainer.appendChild(card);
  });
}

reloadBtn.addEventListener("click", fetchUserData);
fetchUserData();
