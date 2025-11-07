# Todo App

A modern Todo application built using **React**, **Vite**, **Styled Components**,**saas**, **Zustand**, and **TypeScript**. This app demonstrates best practices in state management, modular component design, and clean CSS styling.

## Features

- **Add Todo:** Create new todos with a description.
- **Edit Todo:** Update the description of an existing todo.
- **Delete Todo:** Remove a todo from the list.
- **Toggle Status:** Mark todos as complete or incomplete using a custom checkbox.
- **Search:** Filter todos in real time based on text input.
- **Filter:** Display only completed or incomplete todos.
- **Sort:** Organize todos by "Newest" or "Oldest".
- **Reusability & Internationalization:**  
  The app uses constants for filter and sort options, making it easy to update globally or support internationalization in the future.

## Constants

The project includes constants for filter and sort options, which can be easily updated or internationalized. For example:

- **Sort Constants:**

  - Label: `"Sort"`
  - Options: `"Newest"`, `"Oldest"`, `"Clear Sort"`

- **Filter Constants:**
  - Label: `"Filter:"`
  - Options: `"Completed"`, `"Incomplete"`, `"Clear Filter"`

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/ZendaProduct/gourab-assignment-frontend-service.git
```

### 2. Install Dependencies

```bash
cd gourab-assignment-frontend-service
npm install
```

### 3. Start the Application

```bash
npm run dev
```

This will start the app on `http://localhost:5173/`.

##  Running Test Cases

To ensure the application is working correctly, you can run the **Jest test suite**.  

### **Run Tests**
To execute all test cases, use the following command:

```bash
npm test
```
![Test Cases Snapshots](./images/test-cases.png)

# Screenshots 📸

##  Main Page

![Main Page](./images/main-page.png)

---

## Filtering

### Applying Filters

![Filter](./images/filter-page.png)


### Completed Filter Applied

![Completed Filter](./images/completed-filter.png)
![After Completed Filter](./images/filter-after-completed.png)

---

## Create Todo Modal

### Opening the Create Modal

![Create Modal](./images/create-todo-modal.png)  
![Create Modal - Step 2](./images/added-todo.png)

---

## Sorting Todos

### Sorting 

![Sorting](./images/sort-page.png)  
![Sorting - Newest](./images/sort-newest.png)

---

## Searching Todos

###  Live Search in Action

![Search](./images/searched-todo.png)

---

## ✏️ Update Todo Modal

### Editing an Existing Todo

![Update Modal](./images/update-todo-modal.png)  
![Update Modal - Step 2](./images/after-update-todo.png)
