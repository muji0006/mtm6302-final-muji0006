# Interface states

The normal page opens with an empty collection because a first-time user should not see example beats saved automatically.

## Empty collection

This is the normal first-visit state. The page shows the Add a New Beat form and the message:

> No beats yet. Add your first beat.

## Populated collection

Beat cards are created inside the `#beat-list` container from the `#beat-card-template` template. Each card is planned to show the beat name, BPM, musical key, genre, notes, recording status, Edit and Delete controls.

For a quick visual check before the JavaScript is implemented, add a temporary beat card inside `#beat-list` using the markup in the template, then remove it before committing. Do not add the example beats to the normal first-visit screen.

## No search results

The `#no-results-state` element contains the message “No beats found.” It is hidden in the normal page. The final JavaScript will show it when the collection has saved beats but none match the current search and filters.

To inspect it in the browser before JavaScript is added, remove the `hidden` attribute from `#no-results-state` using the browser's Elements panel. Hide it again before publishing the normal page.

## Success and error feedback

The `#success-message` and `#error-message` elements are included above the form and are hidden by default. The final JavaScript will show the relevant message after an action or validation problem. They can be inspected by removing their `hidden` attributes in the browser's Elements panel.

## Loading state

The application does not use an API, so it does not need a network loading state. Local Storage will be read when the page starts. The JavaScript plan includes handling unavailable or damaged saved data.
