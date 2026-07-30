# 📚 JavaScript Events Practice Tasks

## 📖 Topics Covered

In this class, you have learned:

- Inline Event
- Internal Event
- External Event
- `addEventListener()`
- Event Bubbling
- Event Propagation
- Event Delegation
- Form Handling

---

# 📝 Task 1: Button Click Counter

### 🎯 Objective
Create a button that counts how many times it has been clicked.

### Requirements

- Create a button named **Click Me**
- Create an `<h2>` element showing the count.
- Every click increases the count by **1**.

### Example Output

```text
Count: 1
Count: 2
Count: 3
```

---

# 📝 Task 2: Background Color Changer

### 🎯 Objective

Change the page background color using buttons.

### Requirements

Create three buttons:

- Red
- Green
- Blue

Clicking a button should change the page background to the selected color.

---

# 📝 Task 3: Live Text Preview

### 🎯 Objective

Display whatever the user types instantly.

### Requirements

- Create an input field.
- Create an `<h2>` below it.
- As the user types, show the same text inside the `<h2>`.

### Example

```text
Input:
Hello World

Output:
Hello World
```

---

# 📝 Task 4: Simple Form Validation

### 🎯 Objective

Validate a form before submission.

### Requirements

Create a form with:

- Name
- Email
- Phone

Rules:

- If any field is empty, show an alert.

```text
Please fill all fields.
```

- Otherwise show

```text
Form Submitted Successfully!
```

---

# 📝 Task 5: Student Information

### 🎯 Objective

Read values from a form and display them.

### Requirements

Create a form with:

- Name
- Roll
- Department

After clicking **Submit**, display the information using `alert()`.

### Example

```text
Name : Rahim
Roll : 101
Department : CSE
```

---

# 📝 Task 6: Event Bubbling

### 🎯 Objective

Understand how Event Bubbling works.

### Requirements

Create the following structure:

```html
<div class="grandparent">
    Grand Parent

    <div class="parent">
        Parent

        <button>Child Button</button>

    </div>
</div>
```

Add click events to:

- Grand Parent
- Parent
- Child Button

Click the Child Button and observe the console output.

### Expected Output

```text
Child Clicked
Parent Clicked
Grand Parent Clicked
```

---

# 📝 Task 7: Stop Event Propagation

### 🎯 Objective

Stop an event from bubbling.

### Requirements

Use the same HTML from Task 6.

When clicking the Child Button, only this should appear:

```text
Child Clicked
```

Use `stopPropagation()`.

---

# 📝 Task 8: Event Delegation

### 🎯 Objective

Handle click events using Event Delegation.

### Requirements

Create the following list.

```html
<ul>
    <li>Apple</li>
    <li>Banana</li>
    <li>Orange</li>
</ul>
```

Rules

- Use only **one** event listener.
- Do **not** add event listeners to each `<li>`.

Clicking an item should display:

```text
You clicked Banana
```

---

# 📝 Task 9: Dynamic List with Event Delegation

### 🎯 Objective

Handle dynamically created elements.

### Requirements

Create:

- A list (`<ul>`)
- An **Add Item** button

When the button is clicked:

- Add a new `<li>`.

When any list item is clicked:

- Show its text using `alert()`.

### Rules

- Only one event listener is allowed.
- Use Event Delegation.

---

# 📝 Task 10: Registration Form

### 🎯 Objective

Create a complete registration form.

### Requirements

Create a form containing:

- Full Name
- Email
- Phone
- Department (Select)
- Gender (Radio Button)
- Skills (Checkbox)
- Message (Textarea)

Rules

- Prevent page reload.
- Read all values.
- Display the information using `alert()`.

### Expected Output

```text
Name: Rahim

Email: rahim@gmail.com

Phone: 017XXXXXXXX

Department: Computer

Gender: Male

Skills:
HTML
CSS
JavaScript

Message:
I want to become a web developer.
```

---

# ⭐ Bonus Challenge

## 📝 Task 11: Todo List (Delete Item)

### 🎯 Objective

Use Event Delegation to delete todo items.

### Requirements

Create a Todo List.

Each item should have a Delete button.

### Example

```text
Learn HTML      Delete
Learn CSS       Delete
Learn JavaScript      Delete
```

### Rules

- Use only **one** `addEventListener()`.
- Do **not** attach listeners to each Delete button.
- Use `event.target`.
- Clicking Delete should remove only that specific todo item.

---

# 🚀 Submission Rules

- Complete all tasks using **HTML**, **CSS**, and **JavaScript**.
- Use **addEventListener()** instead of inline events whenever possible.
- Write clean and readable code.
- Use meaningful variable names.
- Push your completed work to **GitHub** and submit the repository link.