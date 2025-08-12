const userContainer = document.getElementById("user-container");
const searchInput = document.getElementById("search");
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const themeText = document.getElementById("theme-text");

let allUsers = [];

// Fetch Users
async function fetchUsers() {
  try {
    const response = await fetch("https://randomuser.me/api/?results=12");
    const data = await response.json();
    allUsers = data.results;
    displayUsers(allUsers);
  } catch (error) {
    userContainer.innerHTML = `<p class="text-red-500">Error loading users</p>`;
  }
}

function displayUsers(users) {
  userContainer.innerHTML = "";

  users.forEach((user) => {
    const card = document.createElement("div");
    card.className =
      "bg-white dark:bg-gray-800 shadow rounded-lg overflow-hidden p-4 transition-colors duration-300";

    card.innerHTML = `
            <img src="${user.picture.large}" alt="${user.name.first}" class="w-24 h-24 rounded-full mx-auto border-4 border-gray-300 dark:border-gray-600">
            <h2 class="mt-3 text-xl font-semibold text-center">${user.name.first} ${user.name.last}</h2>
            <p class="text-center text-sm text-gray-600 dark:text-gray-400">${user.email}</p>
            <p class="text-center text-sm">${user.location.city}, ${user.location.country}</p>

            <button class="mt-4 w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded details-btn">View Details</button>

            <div class="hidden mt-3 text-sm text-gray-700 dark:text-gray-300 details">
                <p><strong>Phone:</strong> ${user.phone}</p>
                <p><strong>Username:</strong> ${user.login.username}</p>
            </div>
        `;

    // Toggle details
    const detailsBtn = card.querySelector(".details-btn");
    const detailsDiv = card.querySelector(".details");
    detailsBtn.addEventListener("click", () => {
      detailsDiv.classList.toggle("hidden");
      detailsBtn.textContent = detailsDiv.classList.contains("hidden")
        ? "View Details"
        : "Hide Details";
    });

    userContainer.appendChild(card);
  });
}

// Search
searchInput.addEventListener("input", (e) => {
  const value = e.target.value.toLowerCase();
  const filtered = allUsers.filter((user) =>
    `${user.name.first} ${user.name.last}`.toLowerCase().includes(value)
  );
  displayUsers(filtered);
});

// Theme toggle
themeToggle.addEventListener("click", () => {
  document.documentElement.classList.toggle("dark");
  const isDark = document.documentElement.classList.contains("dark");
  themeIcon.className = isDark ? "ph ph-sun text-lg" : "ph ph-moon text-lg";
  themeText.textContent = isDark ? "Light Mode" : "Dark Mode";
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

// Load theme preference
if (localStorage.getItem("theme") === "dark") {
  document.documentElement.classList.add("dark");
  themeIcon.className = "ph ph-sun text-lg";
  themeText.textContent = "Light Mode";
}

fetchUsers();
