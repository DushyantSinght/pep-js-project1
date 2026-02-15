# MERN Stack JavaScript Assignment - Task Manager

## 📋 Assignment Requirements Fulfilled

### ✅ All Required Features Implemented:

1. **Tasks Array**: Global `tasks` array to store task objects
2. **Task Structure**: Each task has `id`, `title`, and `status` (pending/completed)
3. **Auto-increment ID**: Automatic ID generation using `nextId` counter
4. **Required Functions**:
   - `addTask(title)` - Adds new task with auto-increment ID
   - `getAllTasks()` - Displays tasks using `console.table()`
   - `completeTask(id)` - Marks task as completed
   - `deleteTask(id)` - Removes task using `filter()`

5. **JavaScript Concepts Used**:
   - ✅ Arrow functions for all functions
   - ✅ `map()` - Used in `getTaskTitles()`
   - ✅ `filter()` - Used in `deleteTask()`, `getPendingTasks()`, `getCompletedTasks()`
   - ✅ `find()` - Used in `completeTask()`, `findTaskById()`

## 🚀 How to Run

```bash
node taskManager.js
```

## 📖 Function Documentation

### Core Functions

#### `addTask(title)`
Adds a new task with auto-incrementing ID.
- **Parameter**: `title` (string) - The task description
- **Returns**: The newly created task object
- **Example**: `addTask('Learn JavaScript')`

#### `getAllTasks()`
Displays all tasks in a formatted table with summary statistics.
- **Returns**: void
- **Output**: Console table showing all tasks

#### `completeTask(id)`
Marks a task as completed by its ID.
- **Parameter**: `id` (number) - The task ID
- **Returns**: The updated task object
- **Example**: `completeTask(1)`

#### `deleteTask(id)`
Removes a task from the array using filter().
- **Parameter**: `id` (number) - The task ID
- **Returns**: The deleted task object
- **Example**: `deleteTask(2)`

### Bonus Helper Functions

#### `getPendingTasks()`
Displays only pending tasks using `filter()`.

#### `getCompletedTasks()`
Displays only completed tasks using `filter()`.

#### `getTaskTitles()`
Returns an array of all task titles using `map()`.

#### `findTaskById(id)`
Finds and displays a specific task using `find()`.

## 🎯 Key JavaScript Concepts Demonstrated

### 1. Arrow Functions
```javascript
const addTask = (title) => { /* ... */ };
```

### 2. Array Methods

**map()** - Transform array elements:
```javascript
const titles = tasks.map(task => task.title);
```

**filter()** - Select elements meeting a condition:
```javascript
tasks = tasks.filter(task => task.id !== id);
```

**find()** - Locate first matching element:
```javascript
const task = tasks.find(task => task.id === id);
```

### 3. Object Destructuring & Template Literals
```javascript
console.log(`✅ Task added: "${newTask.title}" (ID: ${newTask.id})`);
```

### 4. Error Handling
- Validation for empty titles
- Checks for non-existent task IDs
- Prevents duplicate completion

## 📊 Sample Output

The script includes a complete demonstration showing:
1. Adding multiple tasks
2. Displaying all tasks
3. Completing tasks
4. Filtering pending/completed tasks
5. Deleting tasks
6. Using map() to get titles
7. Using find() to locate tasks
8. Error handling scenarios

## 🔧 Customization

You can modify the demo section at the bottom to test different scenarios:

```javascript
// Add your own tasks
addTask('Your custom task');

// Test specific functions
completeTask(1);
deleteTask(2);
getAllTasks();
```

## 📝 Code Quality Features

- **Clean Code**: Well-commented and organized
- **Error Handling**: Robust validation and error messages
- **User Feedback**: Clear console messages with emojis
- **Modular**: Functions are exported for potential reuse
- **Best Practices**: Uses modern ES6+ JavaScript features

## 🎓 Learning Outcomes

This assignment demonstrates:
- Array manipulation in JavaScript
- Higher-order functions (map, filter, find)
- Arrow function syntax
- Object creation and management
- Console methods (console.table, console.log)
- Error handling and validation
- Code organization and modularity

---

**Author**: MERN Stack Student  
**Date**: February 2026  
**Assignment**: JavaScript Foundations - Task Manager
