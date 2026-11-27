# Technical Documentation
## 1. Project Overview
This project is a responsive personal portfolio website built using HTML, CSS, and JavaScript.
For Assignment 3, I added GitHub API integration to display public repositories, project sorting, saved filtering and sorting preferences using localStorage, and improved contact form validation.
I also added lazy loading for project images and a custom favicon. I tested the website using Lighthouse and received a score of 100 in Performance, Accessibility, Best Practices, and SEO.
The website does not use a backend or database.

## 2. Project Files
### `index.html`
Contains the main structure of the website, including:
- Navigation and Home section
- About Me section
- Projects with filtering and sorting options
- GitHub repositories section
- Skills section
- Contact form
- Footer and favicon link

### `css/styles.css`
Contains the website styling, including:
- CSS variables for colors
- Flexbox and CSS Grid layouts
- Responsive design using media queries
- Dark and light themes
- Project sorting dropdown styling
- Form validation styles
- Hover effects and transitions

### `js/script.js`
Contains the interactive features:
- Greeting based on the time of day
- GitHub API integration using fetch()
- Displaying GitHub repositories dynamically
- API error handling
- Project filtering and alphabetical sorting
- Saving user preferences using localStorage
- Dark/light theme toggle
- Contact form validation and feedback
- Automatic current year in the footer

### `assets/images/`
Contains the project illustrations and custom favicon.

### `docs/`
Contains the technical documentation and AI usage report.

## 3. Responsive Design
The website adjusts depending on the screen size.

- Desktop uses multi-column layouts.
- Tablet changes some sections to one column.
- Mobile uses a simpler layout and smaller spacing.

The responsive design is created using CSS Grid, Flexbox, and media queries.

## 4. JavaScript Features

### Greeting
The greeting changes based on the current time using `new Date().getHours()`.

### GitHub API Integration
The website uses `fetch()` to retrieve my public repositories from the GitHub API.

I used `async` and `await` to handle the API request. The repositories are displayed dynamically as cards using JavaScript.

The code also uses `try...catch` to handle errors and display a message if the API request fails.

### Project Filtering and Sorting
Visitors can filter projects by category and sort them alphabetically (A-Z or Z-A).

The filtering feature uses `data-filter` attributes to show or hide project cards.

The sorting feature uses JavaScript's `sort()` and `localeCompare()` methods to arrange projects by name.

Both features work together, allowing visitors to filter and sort projects at the same time.

### State Management
The website uses `localStorage` to remember the selected project filter, sorting order, and light/dark theme.

Saved preferences are restored when the visitor refreshes the page.

### Contact Form Validation
JavaScript validates the name, email, and message fields before accepting the form input.

- Name must contain at least 2 characters.
- Email must match a basic email format using a regular expression.
- Message must contain at least 2 characters.
- Empty fields are not accepted.

If any input is invalid, an error message appears. If all fields are valid, the form displays a confirmation message and resets.

### Theme Toggle
The theme button switches between light and dark mode by adding or removing the `dark-theme` class.

The selected theme is saved using `localStorage`.

### Footer Year
The footer automatically displays the current year using `new Date().getFullYear()`.

## 5. Animations and Transitions
CSS transitions are used to make interactions smoother.

Project cards, filter buttons, and other buttons move slightly when the user hovers over them.

## 6. Accessibility
The website includes:

- Semantic HTML
- Labels for form inputs
- Required form fields
- Image alt text
- `aria-label` for the theme button
- `aria-describedby` for form validation messages
- `aria-live` for contact form feedback
- Responsive design

## 7. Performance and Testing
### Performance Optimization
To improve website performance, I made the following changes:
- Added lazy loading to project images using `loading="lazy"`.
- Reused existing CSS styles for the GitHub repository cards.
- Used lightweight SVG images for the projects and favicon.
- Reused existing JavaScript logic to keep the code simple and organized.

### Lighthouse Testing
I tested the website using Google Chrome Lighthouse with the Mobile setting.

The final results were:

| Category | Score |
|---|---|
| Performance | 100 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

The first test showed a missing favicon error. I fixed it by adding a custom favicon and linking it in `index.html`. After testing again, all four categories received a score of 100.

### Functionality Testing
I also tested the following features:
- GitHub repositories load and display correctly.
- GitHub links open the correct repositories.
- Project filtering and sorting work together.
- Filtering and sorting preferences remain saved after refreshing.
- Contact form validation rejects invalid inputs.
- Valid form inputs display a confirmation message.
- Project images load correctly after adding lazy loading.

## 8. Known Limitation
The contact form does not send messages to a server because no backend is required for this assignment.