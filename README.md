# Personal Portfolio – Assignment 4

## Project Description

This project is the final version of my personal portfolio website developed throughout the SWE363 Web Engineering course.

It builds on Assignments 1, 2, and 3 by improving the visual design, adding interactive features, enhancing accessibility, and improving error handling and privacy.

The website showcases my academic background, projects, and technical skills in a responsive and user-friendly interface.
## Live Deployment

The website is deployed using GitHub Pages and can be accessed here:

[View Live Portfolio](https://saranm18.github.io/202350630-SaraAlmulhim-assignment4/#projects)

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Git and GitHub
- GitHub REST API
- LocalStorage

## Main Features

- Responsive design for desktop, tablet, and mobile devices.
- Professional blue color palette.
- Dark and light modes with saved preferences.
- Dynamic greeting based on the time of day.
- Live project search.
- Project filtering and alphabetical sorting.
- Dynamic project results counter.
- Interactive project details popups.
- GitHub API integration to display selected public repositories.
- GitHub API error handling with a retry button.
- Contact form validation with personalized feedback.
- Keyboard navigation and accessibility improvements.
- Reduced motion support.
- Privacy-focused repository filtering and search engine settings.
- Lazy loading for project images and a custom favicon.

## Project Structure

```text
├── index.html
├── README.md
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── assets/
│   └── images/
├── docs/
│   ├── ai-usage-report.md
│   └── technical-documentation.md
├── presentation/
│   ├── slides.pdf
│   └── demo-video.mp4
└── .gitignore
```

## Setup Instructions

No additional dependencies or package installation are required.

### Requirements

- A modern web browser.
- Python 3 to run the local server.
- An internet connection to retrieve GitHub repositories.

### Running Locally

1. Download or clone the repository.
2. Open the project folder in VS Code.
3. Open the integrated terminal.
4. Run the following command:

   ```bash
   python3 -m http.server 8000
   ```

5. Open the following address in your browser:

   `http://localhost:8000`

6. To stop the server, press `Control + C` in the terminal.

## User Guide

| Feature | How to Use |
|---|---|
| Navigation | Click a navigation link to move to the corresponding section. |
| Theme Toggle | Click the sun or moon icon to switch between light and dark modes. |
| Project Search | Enter a project name or keyword in the search bar. |
| Project Filtering | Select a category to display matching projects. |
| Project Sorting | Select a sorting option from the dropdown menu. |
| Project Details | Click View Details to open a popup containing additional project information. |
| GitHub Repositories | Browse featured repositories and click View on GitHub to explore them. |
| Retry | If the GitHub API request fails, click Retry to load the repositories again. |
| Contact Form | Enter a name, email, and message to test the form validation. |

## Testing and Performance

The website was tested using Google Chrome and Safari. Responsive design was also tested using Safari's Responsive Design Mode.

The main functionality, navigation, project interactions, theme switching, and contact form validation were tested successfully.

### Lighthouse Results

| Category | Score |
|---|---:|
| Performance | 100 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 63 |

The SEO score was affected by an intentional privacy setting that requests search engines not to index the website.

## Privacy Considerations

To reduce unnecessary exposure of personal information:

- Assignment repositories are excluded from the displayed GitHub repositories.
- Search engines are requested not to index the portfolio.
- Personal email and phone number are not published.
- The contact form does not transmit or store submitted messages.

These measures reduce unnecessary exposure but do not make the website or public GitHub repositories private.

## Known Limitations

- The contact form demonstrates client-side validation and does not send emails.
- GitHub repository loading depends on internet connectivity and API availability.
- Repository filtering only affects the repositories displayed on the portfolio.

## AI Usage

ChatGPT was used to assist with planning, code suggestions, debugging, design improvements, testing guidance, and documentation.

I reviewed and modified the suggestions, implemented the features step by step, and tested the website to ensure that I understood the implementation.

Detailed AI usage information is available in:

`docs/ai-usage-report.md`

## Technical Documentation

Additional information about the website architecture, implementation, testing, and design decisions is available in:

`docs/technical-documentation.md`

## Presentation

The final project presentation includes an overview of the application,
technical implementation, live demonstration, challenges, testing results,
AI integration, and future improvements.

- [Presentation Slides](presentation/slides.pdf)
- [Video Demonstration](presentation/demo-video.mp4)
## Future Improvements

- Add more completed academic and personal projects.
- Include additional project screenshots and demonstrations.
- Improve the contact functionality when appropriate.
- Continue updating the portfolio as I develop new technical skills.