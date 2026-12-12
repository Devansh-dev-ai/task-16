# JavaScript DOM and Event Handling

A simple browser-based demo that uses JavaScript DOM selection and event
listeners to update text and change button colors.

## Features

- Greets the user by name.
- Changes a selected color button to its matching background color.
- Uses a responsive, centered page layout.
- Runs directly in the browser without dependencies.

## Getting Started

1. Open `index.html` in a modern web browser.
2. Enter a name in the text input and click **Greet**.
3. Click any of the Red, Blue, Green, or Yellow buttons to change its color.

No installation or build step is required.

## How It Works

- `index.html` provides the greeting heading, name input, greeting button,
  and four color buttons.
- `script.js` listens for click events and updates the DOM:
  - The **Greet** button writes `Hello, <name>` to the page heading.
  - Each color button changes its own background color.
- `style.css` controls the layout and appearance of the page.

## Project Structure

```text
index.html
style.css
script.js
README.md
```

## Technologies

- HTML5
- CSS
- JavaScript
