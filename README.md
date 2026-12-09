# Selenium Assignment – Dynamic Controls

## Website
https://the-internet.herokuapp.com/dynamic_controls

## Test Cases

### Test 1: Remove the Checkbox

**Test File:** `tests/RemarkTest.js`

Steps:
1. Click the Remove button.
2. Verify that the message "It's gone!" appears.
3. Verify that the checkbox is no longer present on the page.

### Test 2: Enable the Text Field

**Test File:** `tests/EnableTest.js`

Steps:
1. Verify that the text field is initially disabled.
2. Click the Enable button.
3. Wait until the text field becomes enabled.
4. Type your name into the text field.
5. Verify that your name is entered correctly.
6. Verify that the message "It's enabled!" appears.

## Requirements

- Use Explicit Waits.
- Do not use `driver.sleep()`.
- Each test must run on a freshly opened page.

## How to Run

Run Test 1:

```bash
node tests/RemarkTest.js
```

Run Test 2:

```bash
node tests/EnableTest.js
```

## Test Execution Screenshot

The following screenshot shows both tests passing in the terminal.

<img width="1591" height="848" alt="Screenshot 2026-12-09 124242" src="https://github.com/user-attachments/assets/ab290679-3fa6-481f-961d-56bf2f2c9418" />


