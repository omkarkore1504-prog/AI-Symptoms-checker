# Symptom Checker

A web-based symptom checker prototype that lets users describe symptoms, select symptoms from a list, and receive preliminary rule-based triage guidance.

> **Medical disclaimer:** This project is an educational prototype, not a clinically validated medical device. It does not provide a diagnosis and must not be used to make medical decisions. If you think you may be experiencing a medical emergency in India, call **112** or seek emergency care.

## Features

- Enter symptoms using natural-language text.
- Select symptoms using clickable symptom chips.
- Filter symptoms using an interactive body map.
- Set symptom duration, severity, and age group.
- View a preliminary priority level: Low, Moderate, High, or Emergency.
- View possible condition matches (not diagnoses).
- Review the built-in knowledge base, including symptoms, weights, conditions, and red-flag rules.
- Add a symptom to the in-memory knowledge base during the current session.
- Run the built-in test cases.
- Responsive layout with light and dark theme support.

## Built with

- HTML5
- CSS3
- Vanilla JavaScript

No framework, package manager, backend, or build step is required.

## Getting started

### Option 1: Open directly

1. Clone or download this repository.
2. Open the project folder.
3. Open `index.html` in a modern web browser.

### Option 2: Run with Visual Studio Code

1. Open the repository folder in Visual Studio Code.
2. Install the **Live Server** extension if it is not already installed.
3. Open `index.html`.
4. Right-click in the editor and select **Open with Live Server**.

## Project structure

```text
symptom-checker/
├── index.html       # Page structure
├── css/
│   └── style.css    # Layout, themes, and responsive styling
├── js/
│   └── script.js    # Symptom matching, assessment, and test runner
├── README.md        # Project documentation
└── .gitignore       # Files excluded from Git
```

## How to use

1. Type symptoms in the description box or select symptom chips.
2. Optionally choose a body area to filter the symptom list.
3. Select duration, severity, and age group.
4. Select **Check symptoms**.
5. Review the preliminary priority, possible condition matches, and explanation.
6. Open **Knowledge base** to inspect the prototype's built-in rules and data.
7. Open **Test runner** and select **Run all tests** to execute the included test cases.

## Testing

The application includes a browser-based test runner with test cases for:

- Valid symptom input
- Emergency red-flag combinations
- Empty and ambiguous input
- Basic misspelling recognition
- Age-group adjustment
- Adding a symptom
- Response time
- Disclaimer visibility

To run the tests, open the app, select **Test runner**, and click **Run all tests**.

These are prototype checks only; passing tests do not establish clinical safety or accuracy.

## Current limitations

- All symptom data and assessment logic run in the browser.
- Newly added symptoms are kept in memory and are not saved after the page is refreshed.
- The symptom matching and condition scoring are simplified demonstration logic.
- Possible-condition percentages are not medically validated probabilities.
- The project does not connect to a clinician, hospital, medical record, or external diagnostic service.

## Future improvements

- Persist custom symptoms using a database.
- Add a backend API and secure data handling.
- Improve accessibility and multilingual support.
- Expand automated unit and integration tests.
- Validate clinical content with qualified healthcare professionals before any real-world clinical use.

## Contributing

Contributions for educational and software quality improvements are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make and test your changes.
4. Submit a pull request describing the change.

Do not submit real patient information, personal health records, or other sensitive data.

## License

No license has been included. Add a license if you want to specify how others may use, modify, and distribute this project.

## Author

Created as an educational web development project.
