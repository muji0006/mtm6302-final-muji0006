# Milestone 3 Progress Note

**Project:** Beat Tracker – Music Production Organizer  
**Developer:** Katok Mujing  
**Client:** Dany Barakat  
**Course:** MTM6302 – Web Development with JavaScript

## Work completed

- Created the main page structure in `index.html`.
- Added the Add a New Beat form with the fields from the client brief.
- Added the My Collection area with a search field, genre filter, status filter, Clear Filters button and Clear All button.
- Added the empty collection message for a first-time user.
- Added markup for success and error messages, a no-results message, and a beat card template.
- Added responsive CSS for the desktop two-column layout and the mobile stacked layout.
- Added visible keyboard focus styles, labels for form controls, and live message areas for feedback.
- Added a JavaScript plan in `js/script.js` for all five required features and Local Storage.
- Added the original client brief, Milestone 2 architecture document, wireframes and communication log to `docs`.

## Changes from the wireframes and plan

The page follows the mobile and desktop wireframes: the header is across the top; the Add a New Beat form appears before the collection on narrow screens; and the form and collection sit beside each other on wider screens. I kept the simple black, white and grey appearance shown in the wireframes.

The client brief says the example beats are for development reference and should not appear automatically. For that reason, the normal page starts with an empty collection. The beat card template is included in the HTML for the populated state that will be used once beats are added.

I included a beat count in the collection heading as a small optional detail from the project plan. The count starts at zero in this prototype.

## JavaScript work still to do

1. Create the beats array and the beat object structure.
2. Load saved beats from Local Storage when the page starts.
3. Add form validation for the beat name and BPM.
4. Implement adding a beat and clearing the form after a successful add.
5. Implement editing a beat using its unique ID.
6. Implement status changes for Idea, In Progress, Recorded and Finished.
7. Implement search and combined genre/status filters.
8. Implement deleting one beat and clearing the full collection with confirmation.
9. Render the empty, populated and no-results states and update the beat count.
10. Test saving, refreshing, clearing saved data, keyboard use and responsive layouts.

## Checks performed

- Checked that the HTML file links to `css/style.css` and `js/script.js`.
- Checked that the script is included immediately before the closing body tag.
- Checked that the form controls have labels and the page has a mobile viewport setting.
- Checked that the CSS includes a desktop layout, tablet/mobile breakpoints and visible focus styles.
- Checked that the JavaScript file contains comments only for the planned behaviour and does not claim that the interactions are implemented.

The page still needs to be opened in a local development server and checked visually at narrow and wide widths. Keyboard navigation, browser console checks and GitHub Pages publishing also remain to be completed.

## Client communication and decisions

The communication log records the introductory message sent to Dany on November 26, 2026, and that no response had been received at the time of that note. The current prototype follows the existing client brief and does not add features outside the agreed scope. Any new feedback or decisions will be added to `communication-log.md`.

## Current status

The HTML and CSS prototype and the JavaScript implementation plan are prepared. The JavaScript interactions are planned but are not implemented in this milestone version.
