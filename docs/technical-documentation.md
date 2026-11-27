# Technical Documentation – Assignment 4

## 1. Project Overview

This project is the final version of my personal portfolio website developed throughout the SWE363 Web Engineering course.

The website is built using HTML, CSS, and JavaScript. Assignment 4 focuses on improving the previous version by adding interactive features, improving the visual design, enhancing accessibility, handling errors, and considering user privacy.

The application uses a client-side architecture without a backend or database.

## 2. Technical Architecture

The website consists of three main layers:

| Layer | Technology | Responsibility |
|---|---|---|
| Structure | HTML | Website content, sections, forms, and interactive elements |
| Presentation | CSS | Styling, layouts, responsiveness, themes, and animations |
| Functionality | JavaScript | User interactions, validation, state management, and API integration |

The website also communicates with the GitHub REST API to retrieve public repository information.

User preferences are stored locally in the browser using `localStorage`.

## 3. Project Files

### `index.html`

Contains the main structure of the website, including:

- Navigation bar and hero section.
- About Me section.
- Projects section with search, filtering, and sorting.
- Dynamic project results counter.
- Interactive project details dialog.
- Featured GitHub repositories section.
- Technical skills section.
- Contact form and validation feedback.
- Footer and favicon.
- Search engine privacy directive.

### `css/styles.css`

Contains all website styling, including:

- CSS variables for colors and themes.
- Flexbox and CSS Grid layouts.
- Responsive media queries.
- Light and dark mode styling.
- Project cards and popup styling.
- Skill categories and tags.
- Contact form validation styles.
- Keyboard focus indicators.
- Reduced motion support.
- Transitions and hover effects.

### `js/script.js`

Contains the website functionality, including:

- Dynamic greeting.
- Project search, filtering, and sorting.
- Dynamic results counter.
- LocalStorage preference management.
- Project details popup.
- Theme switching.
- GitHub API integration and error handling.
- Contact form validation.
- Automatic footer year.

### `assets/images/`

Contains lightweight SVG illustrations for the projects and the website favicon.

### `docs/`

Contains the technical documentation and AI usage report.

## 4. Visual Design and Responsive Layout

For Assignment 4, I updated the visual design to create a more professional and consistent appearance.

The improvements include:

- A professional blue color palette.
- Modern system fonts.
- Improved heading sizes and spacing.
- A gradient background for the hero section.
- Highlighted information in the introduction.
- Organized technical skills into categories.
- Consistent buttons, cards, and borders.

The website uses CSS Grid, Flexbox, and media queries to adapt to different screen sizes.

- Desktop screens display content using multiple columns.
- Tablet screens adjust some sections to fewer columns.
- Mobile screens display project and skill cards vertically.

The mobile navigation supports wrapping to prevent unnecessary horizontal scrolling.

## 5. JavaScript Functionality

### 5.1 Dynamic Greeting

The greeting changes depending on the visitor's local time.

JavaScript uses `new Date().getHours()` to display Good morning, Good afternoon, or Good evening.

### 5.2 Project Search and Filtering

The live search feature allows visitors to find projects by entering keywords.

The search uses the `input` event to update the displayed projects immediately without refreshing the page.

The search text and project content are converted to lowercase to make searching case-insensitive.

The `filterProjects()` function combines two conditions:

- The project matches the selected category.
- The project contains the entered search text.

A project is displayed only when both conditions are satisfied.

This approach allows searching and category filtering to work together.

### 5.3 Project Sorting

Projects can be displayed in three different orders:

- Default order.
- Alphabetical order (A-Z).
- Reverse alphabetical order (Z-A).

JavaScript uses `sort()` and `localeCompare()` to arrange projects by their titles.

The original project order is stored so that visitors can return to the default arrangement.

### 5.4 Dynamic Results Counter

The results counter displays the number of projects that match the current search and category filter.

A variable named `visibleCount` is increased whenever a project satisfies both conditions.

If no projects match, the website displays a helpful message instead of leaving visitors without feedback.

### 5.5 Interactive Project Details

One of the main new features in Assignment 4 is the interactive project details popup.

Project information is stored in a JavaScript object called `projectDetails`.

Each View Details button contains a `data-project` attribute that identifies the selected project.

When the button is clicked:

1. JavaScript reads the project identifier.
2. The corresponding project information is retrieved from the object.
3. The popup content is updated using `textContent`.
4. The popup is opened using `showModal()`.

The popup displays the project title, overview, technologies, and learning outcomes.

A single HTML `dialog` element is reused for both projects instead of creating separate popups.

The popup can be closed using the close button or the Escape key.

### 5.6 Theme Switching

The website supports light and dark modes.

JavaScript adds or removes the `dark-theme` class from the body element.

CSS variables update the website colors based on the selected theme.

The theme button also changes its icon and accessibility label.

### 5.7 State Management

The website uses `localStorage` to remember user preferences.

| Storage Key | Purpose |
|---|---|
| `theme` | Stores the selected light or dark theme |
| `projectFilter` | Stores the selected project category |
| `projectSort` | Stores the selected sorting order |

These preferences are restored when the page is refreshed.

The project search text and contact form data are not saved by the application.

### 5.8 GitHub API Integration

The website uses the GitHub REST API to retrieve public repositories.

JavaScript uses `fetch()` with `async` and `await` to request repository information.

After receiving the response, the application filters the repositories and dynamically creates cards containing:

- Repository name.
- Repository description.
- Link to the original GitHub repository.

If a repository does not have a description, a default message is displayed.

External repository links open in a new tab and use `rel="noopener noreferrer"`.

### 5.9 GitHub API Error Handling

The API request is handled using a `try...catch` block.

The application checks whether the response is successful before processing the repository data.

If the request fails:

- A helpful error message is displayed.
- A Retry button becomes visible.
- The visitor can repeat the request without refreshing the entire website.

The Retry button is hidden during loading and remains hidden when the request succeeds.

The website also displays an appropriate message when no repositories remain after filtering.

### 5.10 Contact Form Validation

The contact form uses client-side JavaScript validation.

The validation requirements are:

| Field | Validation |
|---|---|
| Name | Required and at least 2 characters |
| Email | Required and must match a basic email format |
| Message | Required and at least 2 characters |

JavaScript uses `trim()` to remove unnecessary spaces and a regular expression to validate the email format.

Invalid fields display individual error messages and highlighted borders.

When all fields are valid, the website displays a personalized confirmation message and resets the form.

The confirmation message clearly states that no email was sent.

### 5.11 Automatic Footer Year

The current year is displayed automatically using `new Date().getFullYear()`.

This avoids manually updating the footer every year.

## 6. Accessibility and User Experience

Several accessibility improvements were implemented to make the website easier to use.

These include:

- Semantic HTML elements.
- Descriptive image alternative text.
- Labels for form inputs.
- Accessible theme and popup close buttons.
- Live status messages for dynamic content.
- Keyboard navigation.
- Visible keyboard focus indicators.
- Native HTML dialog functionality.
- Improved validation error contrast in dark mode.
- Responsive layouts.

The website also uses the `prefers-reduced-motion` media query to respect visitors who prefer fewer animations.

Additional scroll padding prevents the sticky navigation bar from covering section headings when navigating between sections.

## 7. Privacy Considerations

Privacy was an important consideration during Assignment 4.

### 7.1 GitHub Repository Filtering

Some university assignment repository names contain personal information, such as my name and ID.

To reduce unnecessary exposure, the application excludes repositories whose names contain the word `assignment`.

The filtering is performed using JavaScript before displaying the repository cards.

This allows the GitHub API feature to remain functional while limiting the information displayed on the portfolio.

However, this filtering only affects the website interface. The original public repositories and GitHub API responses remain accessible.

### 7.2 Search Engine Indexing

The following meta tag was added to the HTML head:

```html
<meta name="robots" content="noindex, nofollow">
```

This requests that compliant search engines do not index the website or follow its links.

The website remains publicly accessible through its direct URL.

This setting reduces discoverability through search engines but does not provide authentication or make the website private.

### 7.3 Contact Form Privacy

The contact form is designed as a demonstration of client-side validation.

Submitted information is not intentionally stored or transmitted by the application during normal operation.

Personal email addresses and phone numbers are not displayed on the portfolio.

This design allows visitors to experience the form functionality without requiring a backend or publishing personal contact information.

## 8. Performance Optimization

The website uses several techniques to maintain efficient performance:

- Lightweight SVG project illustrations.
- Lazy loading for project images.
- System fonts instead of downloading external fonts.
- Reusable CSS variables and styles.
- A reusable project details popup.
- Minimal external dependencies.
- Client-side interactions without unnecessary page refreshes.
- Organized HTML, CSS, and JavaScript files.

No additional JavaScript frameworks or packages are required to run the portfolio.

## 9. Testing and Verification

### 9.1 Browser Compatibility

The website was tested using Google Chrome and Safari.

The main features were tested in both browsers to verify that they worked correctly.

### 9.2 Responsive Design Testing

Safari's Responsive Design Mode was used to test the mobile layout.

The following elements were checked:

- Navigation links.
- Hero section and buttons.
- Project cards.
- Project details popup.
- Search and filtering controls.
- Technical skills cards.
- Contact form.
- Light and dark modes.
- Horizontal scrolling.

The mobile responsiveness tests were completed successfully.

### 9.3 Functionality Testing

| Feature | Result |
|---|---|
| Navigation links | Passed |
| Light and dark mode | Passed |
| Theme preference restoration | Passed |
| Live project search | Passed |
| Category filtering | Passed |
| Project sorting | Passed |
| Dynamic results counter | Passed |
| No matching projects message | Passed |
| Project details popup | Passed |
| GitHub API integration | Passed |
| GitHub repository filtering | Passed |
| GitHub Retry button | Passed |
| Invalid contact form inputs | Passed |
| Valid contact form submission | Passed |
| Dark mode validation feedback | Passed |

The GitHub error handling feature was tested by disconnecting the internet connection and checking that the error message and Retry button appeared.

After reconnecting, the repository loading functionality was restored.

### 9.4 Lighthouse Testing

Google Chrome Lighthouse was used to evaluate website performance, accessibility, best practices, and SEO.

The recorded results were:

| Category | Assignment 3 | Assignment 4 |
|---|---:|---:|
| Performance | 100 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 63 |

The website maintained a score of 100 in Performance, Accessibility, and Best Practices after the new functionality was implemented.

The lower SEO score was affected by the intentional `noindex, nofollow` privacy setting.

Lighthouse reported that the page was blocked from indexing. This restriction was intentionally retained to reduce the public discoverability of the portfolio.
### 9.5 Live Deployment Testing

The website was deployed successfully using GitHub Pages from the main branch.

All main features were tested on the live website and worked correctly.

The search engine privacy directive was also verified in the deployed HTML source.

## 10. Technical Challenges and Solutions

### Combining Search, Filtering, and Sorting

One challenge was ensuring that the new search functionality did not interfere with the existing filtering and sorting features.

This was addressed by combining the search and category conditions into a reusable `filterProjects()` function while maintaining the existing sorting logic.

### Reusing the Project Details Popup

Instead of creating a separate popup for every project, I used a single dialog element and dynamically updated its content.

This reduced repeated HTML and made the feature easier to maintain.

### Handling GitHub API Failures

Internet connectivity and API availability can affect repository loading.

I improved the error handling by adding a Retry button and clearer feedback.

### Balancing Public Accessibility and Privacy

The assignment requires a publicly accessible website. However, I wanted to reduce unnecessary exposure of personal information.

I implemented repository filtering, search engine indexing restrictions, and a demonstration-only contact form.

These measures reduce exposure while maintaining the required website functionality.

### Improving Dark Mode Accessibility

The original validation error color was less readable against dark backgrounds.

I introduced separate error color values for light and dark modes using CSS variables.

## 11. Code Quality and Maintainability

The source code is organized into separate HTML, CSS, and JavaScript files. Descriptive naming, consistent indentation, reusable functions, and meaningful comments were used to improve readability and maintainability. Git was used to track changes after implementing and testing each feature.

## 12. Known Limitations

- The contact form does not send emails or use a backend.
- GitHub repository loading depends on internet connectivity and API availability.
- The GitHub API request retrieves up to 100 repositories without pagination.
- Repository filtering excludes assignment names but does not make public repositories private.
- Search engine privacy directives do not guarantee complete privacy.
- The portfolio currently showcases two completed academic projects.

## 13. Future Improvements

Future improvements may include:

- Adding more completed academic and personal projects.
- Adding project screenshots and demonstrations.
- Improving contact functionality using a secure backend or external service.
- Expanding the portfolio as I gain more technical experience.
- Improving repository selection and supporting API pagination if needed.
