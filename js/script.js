// Show a greeting depending on the current time
const greeting = document.getElementById("greeting");
const currentHour = new Date().getHours();

if (currentHour < 12) {
    greeting.textContent = "Good morning!";
} else if (currentHour < 18) {
    greeting.textContent = "Good afternoon!";
} else {
    greeting.textContent = "Good evening!";
}
// Filter projects based on the selected category
const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const selectedFilter = button.dataset.filter;
        // Remember the selected project category
        localStorage.setItem("projectFilter", selectedFilter);
        // Update the active filter button
        filterButtons.forEach((filterButton) => {
            filterButton.classList.remove("active");
        });

        button.classList.add("active");

        // Show only projects that match the selected category
        projectCards.forEach((project) => {
            const projectCategory = project.dataset.category;

            if (selectedFilter === "all" || projectCategory === selectedFilter) {
                project.style.display = "block";
            } else {
                project.style.display = "none";
            }
        });
    });
});
// Restore the saved project filter when the page loads
const savedFilter = localStorage.getItem("projectFilter");

if (savedFilter) {
    const savedButton = Array.from(filterButtons).find(
        (button) => button.dataset.filter === savedFilter
    );

    if (savedButton) {
        savedButton.click();
    }
}
// Sort projects by their names
const projectSort = document.getElementById("projectSort");
const projectGrid = document.querySelector("#projects .project-grid");

// Save the original order of the projects
const originalProjects = Array.from(
    projectGrid.querySelectorAll(".project-card")
);

projectSort.addEventListener("change", () => {
    const selectedSort = projectSort.value;
    // Remember the selected sorting order
    localStorage.setItem("projectSort", selectedSort);
    const sortedProjects = [...originalProjects];

    if (selectedSort === "az") {
        sortedProjects.sort((a, b) =>
            a.querySelector("h3").textContent.localeCompare(
                b.querySelector("h3").textContent
            )
        );
    } else if (selectedSort === "za") {
        sortedProjects.sort((a, b) =>
            b.querySelector("h3").textContent.localeCompare(
                a.querySelector("h3").textContent
            )
        );
    }

    // Display the projects in the selected order
    sortedProjects.forEach((project) => {
        projectGrid.appendChild(project);
    });
});
// Restore the saved sorting preference
const savedSort = localStorage.getItem("projectSort");

if (["default", "az", "za"].includes(savedSort)) {
    projectSort.value = savedSort;
    projectSort.dispatchEvent(new Event("change"));
}

// Switch between dark and light mode
const themeToggle = document.getElementById("themeToggle");
// Load the saved theme when the page opens
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
    themeToggle.textContent = "☀️";
    themeToggle.setAttribute("aria-label", "Switch to light theme");
}

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    const isDark = document.body.classList.contains("dark-theme");
    themeToggle.textContent = isDark ? "☀️" : "🌙";
    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light theme" : "Switch to dark theme"
    );
    // Save the selected theme
    localStorage.setItem("theme", isDark ? "dark" : "light");
});

// Contact form validation and feedback
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    let isValid = true;
    // Clear previous error messages
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    formStatus.textContent = "";

    nameInput.classList.remove("input-invalid");
    emailInput.classList.remove("input-invalid");
    messageInput.classList.remove("input-invalid");

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    // Check the name
    if (name === "") {
        nameError.textContent = "Please enter your name.";
        nameInput.classList.add("input-invalid");
        isValid = false;
    } else if (name.length < 2) {
        nameError.textContent = "Name must be at least 2 characters.";
        nameInput.classList.add("input-invalid");
        isValid = false;
    }

    // Check the email
    if (email === "") {
        emailError.textContent = "Please enter your email.";
        emailInput.classList.add("input-invalid");
        isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        emailError.textContent = "Please enter a valid email address.";
        emailInput.classList.add("input-invalid");
        isValid = false;
    }

    // Check the message
    // Check the message
    if (message === "") {
        messageError.textContent = "Please enter a message.";
        messageInput.classList.add("input-invalid");
        isValid = false;
    } else if (message.length < 2) {
        messageError.textContent = "Message must be at least 2 characters.";
        messageInput.classList.add("input-invalid");
        isValid = false;
    }

    // Show success feedback only if every field is valid
    if (isValid) {
        formStatus.textContent =
            `Thanks, ${name}! Your message was validated successfully.`;

        contactForm.reset();
    }
});

// Keep the footer year current automatically 
document.getElementById("year").textContent = new Date().getFullYear();
// Fetch public repositories from GitHub
async function loadGitHubRepos() {
    const githubStatus = document.getElementById("githubStatus");
    githubStatus.textContent = "Loading repositories...";

    try {
        const response = await fetch(
            "https://api.github.com/users/saranm18/repos?sort=updated&per_page=6"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch repositories.");
        }

        const repositories = await response.json();

        // Get the container where repositories will appear
        const githubRepos = document.getElementById("githubRepos");
        githubRepos.innerHTML = "";

        // Create a card for each repository
        repositories.forEach((repo) => {
            const card = document.createElement("article");
            card.className = "project-card";

            const content = document.createElement("div");
            content.className = "project-card-content";

            const title = document.createElement("h3");
            title.textContent = repo.name;

            const description = document.createElement("p");
            description.textContent = repo.description || "No description available.";

            const link = document.createElement("a");
            link.href = repo.html_url;
            link.textContent = "View on GitHub";
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            content.append(title, description, link);
            card.appendChild(content);
            githubRepos.appendChild(card);
        });

        githubStatus.textContent = `Found ${repositories.length} repositories.`;
            } catch (error) {
                console.error(error);
                githubStatus.textContent = "Unable to load GitHub repositories.";
            }
        }

loadGitHubRepos();