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
// Search and filter projects
const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll("#projects .project-card");
const projectSearch = document.getElementById("projectSearch");

let selectedFilter = "all";
// Show projects that match both search and category
function filterProjects() {
    const searchText = projectSearch.value.trim().toLowerCase();
    let visibleCount = 0;
    projectCards.forEach((project) => {
        const projectCategory = project.dataset.category;
        const projectText = project.textContent.toLowerCase();

        const matchesCategory =
            selectedFilter === "all" || projectCategory === selectedFilter;

        const matchesSearch = projectText.includes(searchText);

        if (matchesCategory && matchesSearch) {
            project.style.display = "block";
            visibleCount++;
        } else {
            project.style.display = "none";
        }
    });

    // Update the results counter
    const projectResults = document.getElementById("projectResults");

    if (visibleCount === 0) {
        projectResults.textContent = "No matching projects found.";
    } else {
        projectResults.textContent =
            `Showing ${visibleCount} of ${projectCards.length} projects`;
    }
}

// Update the selected category
filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        selectedFilter = button.dataset.filter;

        localStorage.setItem("projectFilter", selectedFilter);

        filterButtons.forEach((filterButton) => {
            filterButton.classList.remove("active");
        });

        button.classList.add("active");

        filterProjects();
    });
});

// Filter projects whenever the visitor types
projectSearch.addEventListener("input", filterProjects);

// Restore the saved project filter
const savedFilter = localStorage.getItem("projectFilter");
if (savedFilter) {
    const savedButton = Array.from(filterButtons).find(
        (button) => button.dataset.filter === savedFilter
    );

    if (savedButton) {
        savedButton.click();
    }
}
filterProjects();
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
            `Thanks, ${name}! Your message was validated successfully. No email was sent.`;

        contactForm.reset();
    }
});

// Keep the footer year current automatically 
document.getElementById("year").textContent = new Date().getFullYear();
// Fetch public repositories from GitHub
const githubRetry = document.getElementById("githubRetry");
async function loadGitHubRepos() {
    const githubStatus = document.getElementById("githubStatus");
    githubStatus.textContent = "Loading repositories...";
    //Hide the retry button while loading
    githubRetry.hidden = true;

    try {
        const response = await fetch(
            "https://api.github.com/users/saranm18/repos?sort=updated&per_page=100"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch repositories.");
        }

        const allRepositories = await response.json();

        //Exclude university assignment repositories for privacy
        const repositories = allRepositories.filter((repo) => {
            return !repo.name.toLowerCase().includes("assignment");
        });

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

        // Display the number of selected repositories
            if (repositories.length === 0) {
                githubStatus.textContent =
                    "No featured repositories available at the moment.";
            } else {
                githubStatus.textContent =
                    `Showing ${repositories.length} featured repositories.`;
            }
            } catch (error) {
                console.error(error);
                githubStatus.textContent =
                "Unable to load GitHub repositories. Please try again.";
            // Show the retry button when the request fails
            githubRetry.hidden = false;
            }
        }

loadGitHubRepos();
// Retry the GitHub request when the button is clicked
githubRetry.addEventListener("click", loadGitHubRepos);

//Information displayed in the project details popup
const projectDetails = {
    cinema: {
        title: "Cinema Reservation System",
        description: "A team project developed to manage movie listings, seat availability, and customer reservations.",
        technologies: "Java, Object-Oriented Programming, Data Structures",
        learning: "Improved my programming, problem-solving, and teamwork skills."
    },
    parking: {
        title: "Parking Reservation App",
        description: "A software engineering project designed to help students find and reserve available parking spaces.",
        technologies: "Figma, UI Design, Software Engineering",
        learning: "Developed my skills in requirements analysis, interface design, and teamwork."
    }
};
//Select project popup elements
const projectModal = document.getElementById("projectModal");
const detailsButtons = document.querySelectorAll(".details-button");
const closeModal = document.getElementById("closeModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalTechnologies = document.getElementById("modalTechnologies");
const modalLearning = document.getElementById("modalLearning");
//Display information about the selected project
detailsButtons.forEach(button => {
    button.addEventListener("click", () => {
        const projectId = button.dataset.project;
        const project = projectDetails[projectId];
        modalTitle.textContent = project.title;
        modalDescription.textContent = project.description;
        modalTechnologies.textContent = project.technologies;
        modalLearning.textContent = project.learning;
        projectModal.showModal();
    });
});
//Close the project details popup
closeModal.addEventListener("click", () => {
    projectModal.close();
});