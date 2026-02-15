// MERN Stack JavaScript Assignment - Task Manager
// JavaScript Foundations Implementation

// Tasks array to store task objects
let tasks = [];

// Auto-increment ID counter
let nextId = 1;

// Add a new task with auto-increment ID
const addTask = (title) => {
  if (!title || title.trim() === '') {
    console.log('❌ Error: Task title cannot be empty');
    return;
  }

  const newTask = {
    id: nextId++,
    title: title.trim(),
    status: 'pending'
  };

  tasks.push(newTask);
  console.log(`✅ Task added successfully: "${newTask.title}" (ID: ${newTask.id})`);
  return newTask;
};

// Get all tasks and display using console.table()
const getAllTasks = () => {
  if (tasks.length === 0) {
    console.log('📝 No tasks found. Add some tasks to get started!');
    return;
  }

  console.log('\n📋 All Tasks:');
  console.table(tasks);
  
  // Summary statistics
  const pendingCount = tasks.filter(task => task.status === 'pending').length;
  const completedCount = tasks.filter(task => task.status === 'completed').length;
  
  console.log(`\n📊 Summary: ${tasks.length} total | ${pendingCount} pending | ${completedCount} completed\n`);
};

// Mark a task as completed
const completeTask = (id) => {
  const task = tasks.find(task => task.id === id);
  
  if (!task) {
    console.log(`❌ Error: Task with ID ${id} not found`);
    return;
  }

  if (task.status === 'completed') {
    console.log(`ℹ️  Task "${task.title}" is already completed`);
    return;
  }

  task.status = 'completed';
  console.log(`✅ Task completed: "${task.title}" (ID: ${id})`);
  return task;
};

// Delete a task by ID using filter()
const deleteTask = (id) => {
  const taskToDelete = tasks.find(task => task.id === id);
  
  if (!taskToDelete) {
    console.log(`❌ Error: Task with ID ${id} not found`);
    return;
  }

  tasks = tasks.filter(task => task.id !== id);
  console.log(`🗑️  Task deleted: "${taskToDelete.title}" (ID: ${id})`);
  return taskToDelete;
};

// Additional helper functions using map(), filter(), and find()

// Get all pending tasks
const getPendingTasks = () => {
  const pendingTasks = tasks.filter(task => task.status === 'pending');
  
  if (pendingTasks.length === 0) {
    console.log('✨ No pending tasks! All done.');
    return;
  }

  console.log('\n⏳ Pending Tasks:');
  console.table(pendingTasks);
};

// Get all completed tasks
const getCompletedTasks = () => {
  const completedTasks = tasks.filter(task => task.status === 'completed');
  
  if (completedTasks.length === 0) {
    console.log('📭 No completed tasks yet.');
    return;
  }

  console.log('\n✅ Completed Tasks:');
  console.table(completedTasks);
};

// Get task titles only (using map())
const getTaskTitles = () => {
  const titles = tasks.map(task => task.title);
  console.log('\n📝 Task Titles:', titles);
  return titles;
};

// Find a specific task by ID
const findTaskById = (id) => {
  const task = tasks.find(task => task.id === id);
  
  if (!task) {
    console.log(`❌ Task with ID ${id} not found`);
    return null;
  }

  console.log('\n🔍 Task Found:');
  console.table([task]);
  return task;
};

// ========================================
// DEMONSTRATION & TESTING
// ========================================

console.log('🚀 MERN Stack Task Manager - JavaScript Foundations\n');
console.log('='.repeat(60));

// 1. Adding tasks
console.log('\n1️⃣  ADDING TASKS:');
console.log('-'.repeat(60));
addTask('Complete JavaScript assignment');
addTask('Study MERN stack concepts');
addTask('Build a REST API');
addTask('Learn MongoDB');
addTask('Practice React hooks');

// 2. Display all tasks
console.log('\n2️⃣  DISPLAYING ALL TASKS:');
console.log('-'.repeat(60));
getAllTasks();

// 3. Complete some tasks
console.log('\n3️⃣  COMPLETING TASKS:');
console.log('-'.repeat(60));
completeTask(1);
completeTask(3);
completeTask(5);

// 4. Display updated tasks
console.log('\n4️⃣  UPDATED TASK LIST:');
console.log('-'.repeat(60));
getAllTasks();

// 5. Show pending tasks
console.log('\n5️⃣  PENDING TASKS ONLY:');
console.log('-'.repeat(60));
getPendingTasks();

// 6. Show completed tasks
console.log('\n6️⃣  COMPLETED TASKS ONLY:');
console.log('-'.repeat(60));
getCompletedTasks();

// 7. Delete a task
console.log('\n7️⃣  DELETING TASKS:');
console.log('-'.repeat(60));
deleteTask(2);

// 8. Display final state
console.log('\n8️⃣  FINAL TASK LIST:');
console.log('-'.repeat(60));
getAllTasks();

// 9. Get all task titles using map()
console.log('\n9️⃣  TASK TITLES (using map()):');
console.log('-'.repeat(60));
getTaskTitles();

// 10. Find specific task using find()
console.log('\n🔟 FIND TASK BY ID (using find()):');
console.log('-'.repeat(60));
findTaskById(4);

// 11. Test error handling
console.log('\n1️⃣1️⃣  ERROR HANDLING TESTS:');
console.log('-'.repeat(60));
addTask('');  // Empty title
completeTask(999);  // Non-existent ID
deleteTask(999);  // Non-existent ID
completeTask(1);  // Already completed

console.log('\n' + '='.repeat(60));
console.log('✨ Task Manager Demo Complete!\n');

// Export functions for potential module use
module.exports = {
  addTask,
  getAllTasks,
  completeTask,
  deleteTask,
  getPendingTasks,
  getCompletedTasks,
  getTaskTitles,
  findTaskById,
  tasks
};
