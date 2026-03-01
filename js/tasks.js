/**
 * Task Management Module
 * Handles CRUD operations for tasks, filtering, sorting, and search
 */

const TasksModule = {
  /**
   * Initialize tasks module
   */
  init() {
    this.setupEventListeners();
    this.loadTasks();
  },

  /**
   * Setup all event listeners
   */
  setupEventListeners() {
    // Add task button
    const addTaskBtn = document.getElementById('addTaskBtn');
    if (addTaskBtn) {
      addTaskBtn.addEventListener('click', () => this.openAddTaskModal());
    }

    // Quick add form
    const quickAddForm = document.getElementById('quickAddForm');
    if (quickAddForm) {
      quickAddForm.addEventListener('submit', (e) => this.handleQuickAdd(e));
    }

    // View all tasks button
    const viewAllTasksBtn = document.getElementById('viewAllTasksBtn');
    if (viewAllTasksBtn) {
      viewAllTasksBtn.addEventListener('click', () => {
        const dashboard = DashboardModule;
        if (dashboard) {
          dashboard.switchSection('tasks');
        }
      });
    }

    // Task modal
    const closeModalBtn = document.getElementById('closeModalBtn');
    if (closeModalBtn) {
      closeModalBtn.addEventListener('click', () => this.closeTaskModal());
    }

    const cancelTaskBtn = document.getElementById('cancelTaskBtn');
    if (cancelTaskBtn) {
      cancelTaskBtn.addEventListener('click', () => this.closeTaskModal());
    }

    const saveTaskBtn = document.getElementById('saveTaskBtn');
    if (saveTaskBtn) {
      saveTaskBtn.addEventListener('click', () => this.saveTask());
    }

    // Task form submit (prevent default)
    const taskForm = document.getElementById('taskForm');
    if (taskForm) {
      taskForm.addEventListener('submit', (e) => e.preventDefault());
    }

    // Filters and search
    const taskSearch = document.getElementById('taskSearch');
    if (taskSearch) {
      taskSearch.addEventListener('input', () => this.filterAndDisplayTasks());
    }

    const priorityFilter = document.getElementById('priorityFilter');
    if (priorityFilter) {
      priorityFilter.addEventListener('change', () => this.filterAndDisplayTasks());
    }

    const statusFilter = document.getElementById('statusFilter');
    if (statusFilter) {
      statusFilter.addEventListener('change', () => this.filterAndDisplayTasks());
    }

    const sortFilter = document.getElementById('sortFilter');
    if (sortFilter) {
      sortFilter.addEventListener('change', () => this.filterAndDisplayTasks());
    }

    // Search in other sections
    const completedSearch = document.getElementById('completedSearch');
    if (completedSearch) {
      completedSearch.addEventListener('input', () => this.displayCompletedTasks());
    }

    const pendingSearch = document.getElementById('pendingSearch');
    if (pendingSearch) {
      pendingSearch.addEventListener('input', () => this.displayPendingTasks());
    }

    // Delete confirmation modal
    const closeDeleteModalBtn = document.getElementById('closeDeleteModalBtn');
    if (closeDeleteModalBtn) {
      closeDeleteModalBtn.addEventListener('click', () => this.closeDeleteModal());
    }

    const cancelDeleteBtn = document.getElementById('cancelDeleteBtn');
    if (cancelDeleteBtn) {
      cancelDeleteBtn.addEventListener('click', () => this.closeDeleteModal());
    }

    const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
    if (confirmDeleteBtn) {
      confirmDeleteBtn.addEventListener('click', () => this.confirmDelete());
    }

    // Modal click outside
    const taskModal = document.getElementById('taskModal');
    if (taskModal) {
      taskModal.addEventListener('click', (e) => {
        if (e.target === taskModal) {
          this.closeTaskModal();
        }
      });
    }

    const deleteConfirmModal = document.getElementById('deleteConfirmModal');
    if (deleteConfirmModal) {
      deleteConfirmModal.addEventListener('click', (e) => {
        if (e.target === deleteConfirmModal) {
          this.closeDeleteModal();
        }
      });
    }
  },

  /**
   * Get current user's tasks from localStorage
   */
  getCurrentUserTasks() {
    const user = AuthModule.getCurrentUser();
    if (!user) return [];

    const allTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    return allTasks.filter(task => task.userId === user.id);
  },

  /**
   * Get all tasks (including other users')
   */
  getAllTasks() {
    return JSON.parse(localStorage.getItem('tasks') || '[]');
  },

  /**
   * Save all tasks
   */
  saveTasks(tasks) {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    this.notifyTasksChanged();
  },

  /**
   * Add new task
   */
  addTask(task) {
    const user = AuthModule.getCurrentUser();
    if (!user) return;

    const newTask = {
      id: Date.now(),
      userId: user.id,
      title: task.title,
      description: task.description || '',
      priority: task.priority || 'medium',
      dueDate: task.dueDate || null,
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const allTasks = this.getAllTasks();
    allTasks.push(newTask);
    this.saveTasks(allTasks);

    return newTask;
  },

  /**
   * Update existing task
   */
  updateTask(taskId, updates) {
    const allTasks = this.getAllTasks();
    const taskIndex = allTasks.findIndex(t => t.id === taskId);

    if (taskIndex === -1) return false;

    allTasks[taskIndex] = {
      ...allTasks[taskIndex],
      ...updates,
      updatedAt: new Date().toISOString()
    };

    this.saveTasks(allTasks);
    return true;
  },

  /**
   * Delete task
   */
  deleteTask(taskId) {
    const allTasks = this.getAllTasks();
    const filteredTasks = allTasks.filter(t => t.id !== taskId);
    this.saveTasks(filteredTasks);
  },

  /**
   * Toggle task completion
   */
  toggleTaskCompletion(taskId) {
    const allTasks = this.getAllTasks();
    const task = allTasks.find(t => t.id === taskId);

    if (task) {
      task.completed = !task.completed;
      this.saveTasks(allTasks);
    }
  },

  /**
   * Open add task modal
   */
  openAddTaskModal() {
    // Reset form
    document.getElementById('taskForm').reset();
    document.getElementById('modalTitle').textContent = 'Add New Task';
    document.getElementById('taskTitleError').textContent = '';
    document.getElementById('dueDateError').textContent = '';

    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('taskDueDate').min = today;

    // Clear stored task id
    this.currentEditingTaskId = null;

    // Show modal
    const modal = document.getElementById('taskModal');
    modal.classList.add('show');
  },

  /**
   * Close task modal
   */
  closeTaskModal() {
    const modal = document.getElementById('taskModal');
    modal.classList.remove('show');
    this.currentEditingTaskId = null;
  },

  /**
   * Save task (add or update)
   */
  saveTask() {
    const title = document.getElementById('taskTitle').value.trim();
    const description = document.getElementById('taskDescription').value.trim();
    const priority = document.getElementById('taskPriority').value;
    const dueDate = document.getElementById('taskDueDate').value;

    // Clear previous errors
    document.getElementById('taskTitleError').textContent = '';
    document.getElementById('dueDateError').textContent = '';

    let hasError = false;

    // Validation
    if (!title) {
      document.getElementById('taskTitleError').textContent = 'Task title is required';
      hasError = true;
    }

    if (dueDate) {
      const selectedDate = new Date(dueDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (selectedDate < today) {
        document.getElementById('dueDateError').textContent = 'Due date cannot be in the past';
        hasError = true;
      }
    }

    if (hasError) return;

    if (this.currentEditingTaskId) {
      // Update existing task
      this.updateTask(this.currentEditingTaskId, {
        title,
        description,
        priority,
        dueDate
      });
      showToast('Task updated successfully', 'success');
    } else {
      // Add new task
      this.addTask({
        title,
        description,
        priority,
        dueDate
      });
      showToast('Task created successfully', 'success');
    }

    this.closeTaskModal();
    this.loadTasks();
  },

  /**
   * Handle quick add form
   */
  handleQuickAdd(e) {
    e.preventDefault();

    const title = document.getElementById('quickTaskTitle').value.trim();
    const priority = document.getElementById('quickTaskPriority').value;

    if (!title) {
      showToast('Please enter a task title', 'warning');
      return;
    }

    this.addTask({
      title,
      priority,
      description: '',
      dueDate: null
    });

    document.getElementById('quickAddForm').reset();
    showToast('Task added successfully', 'success');
    this.loadTasks();
  },

  /**
   * Edit task
   */
  editTask(taskId) {
    const allTasks = this.getAllTasks();
    const task = allTasks.find(t => t.id === taskId);

    if (!task) return;

    // Populate modal with task data
    document.getElementById('taskTitle').value = task.title;
    document.getElementById('taskDescription').value = task.description;
    document.getElementById('taskPriority').value = task.priority;
    document.getElementById('taskDueDate').value = task.dueDate || '';
    document.getElementById('modalTitle').textContent = 'Edit Task';

    this.currentEditingTaskId = taskId;

    // Show modal
    const modal = document.getElementById('taskModal');
    modal.classList.add('show');
  },

  /**
   * Open delete confirmation
   */
  openDeleteConfirm(taskId) {
    this.taskToDelete = taskId;
    document.getElementById('deleteConfirmModal').classList.add('show');
  },

  /**
   * Close delete confirmation
   */
  closeDeleteModal() {
    document.getElementById('deleteConfirmModal').classList.remove('show');
    this.taskToDelete = null;
  },

  /**
   * Confirm and execute delete
   */
  confirmDelete() {
    if (this.taskToDelete) {
      this.deleteTask(this.taskToDelete);
      showToast('Task deleted successfully', 'success');
      this.loadTasks();
      this.closeDeleteModal();
    }
  },

  /**
   * Filter and display tasks
   */
  filterAndDisplayTasks() {
    let tasks = this.getCurrentUserTasks();
    const searchQuery = document.getElementById('taskSearch').value.toLowerCase();
    const priorityFilter = document.getElementById('priorityFilter').value;
    const statusFilter = document.getElementById('statusFilter').value;
    const sortFilter = document.getElementById('sortFilter').value;

    // Search filter
    if (searchQuery) {
      tasks = tasks.filter(task =>
        task.title.toLowerCase().includes(searchQuery) ||
        task.description.toLowerCase().includes(searchQuery)
      );
    }

    // Priority filter
    if (priorityFilter) {
      tasks = tasks.filter(task => task.priority === priorityFilter);
    }

    // Status filter
    if (statusFilter === 'completed') {
      tasks = tasks.filter(task => task.completed);
    } else if (statusFilter === 'pending') {
      tasks = tasks.filter(task => !task.completed);
    }

    // Sorting
    if (sortFilter === 'date-new') {
      tasks.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sortFilter === 'date-old') {
      tasks.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    } else if (sortFilter === 'priority-high') {
      const priorityOrder = { high: 0, medium: 1, low: 2 };
      tasks.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
    } else if (sortFilter === 'priority-low') {
      const priorityOrder = { low: 0, medium: 1, high: 2 };
      tasks.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
    }

    this.renderTasks(tasks, 'allTasksContainer');
  },

  /**
   * Display completed tasks
   */
  displayCompletedTasks() {
    let tasks = this.getCurrentUserTasks().filter(t => t.completed);
    const searchQuery = document.getElementById('completedSearch').value.toLowerCase();

    if (searchQuery) {
      tasks = tasks.filter(task =>
        task.title.toLowerCase().includes(searchQuery) ||
        task.description.toLowerCase().includes(searchQuery)
      );
    }

    tasks.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    this.renderTasks(tasks, 'completedTasksContainer');
  },

  /**
   * Display pending tasks
   */
  displayPendingTasks() {
    let tasks = this.getCurrentUserTasks().filter(t => !t.completed);
    const searchQuery = document.getElementById('pendingSearch').value.toLowerCase();

    if (searchQuery) {
      tasks = tasks.filter(task =>
        task.title.toLowerCase().includes(searchQuery) ||
        task.description.toLowerCase().includes(searchQuery)
      );
    }

    tasks.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    this.renderTasks(tasks, 'pendingTasksContainer');
  },

  /**
   * Render tasks
   */
  renderTasks(tasks, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (tasks.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">📭</div>
          <p>No tasks found</p>
        </div>
      `;
      return;
    }

    container.innerHTML = tasks.map(task => this.createTaskElement(task)).join('');

    // Add event listeners to task buttons
    tasks.forEach(task => {
      const completeBtn = document.querySelector(`[data-complete-btn="${task.id}"]`);
      const editBtn = document.querySelector(`[data-edit-btn="${task.id}"]`);
      const deleteBtn = document.querySelector(`[data-delete-btn="${task.id}"]`);

      if (completeBtn) {
        completeBtn.addEventListener('click', () => {
          this.toggleTaskCompletion(task.id);
          this.loadTasks();
        });
      }

      if (editBtn) {
        editBtn.addEventListener('click', () => this.editTask(task.id));
      }

      if (deleteBtn) {
        deleteBtn.addEventListener('click', () => this.openDeleteConfirm(task.id));
      }
    });
  },

  /**
   * Create task element HTML
   */
  createTaskElement(task) {
    const dueDate = task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No due date';
    const completedClass = task.completed ? 'completed' : '';

    return `
      <div class="task-card ${task.priority} ${completedClass}">
        <div class="task-header">
          <h4 class="task-title">${this.escapeHtml(task.title)}</h4>
          <span class="task-priority ${task.priority}">${task.priority.toUpperCase()}</span>
        </div>
        
        ${task.description ? `<p class="task-description">${this.escapeHtml(task.description)}</p>` : ''}
        
        <div class="task-meta">
          <span class="task-due-date">📅 ${dueDate}</span>
          <span>${task.completed ? '✓ Completed' : '⏳ Pending'}</span>
        </div>

        <div class="task-actions">
          <button class="btn btn-sm btn-success" data-complete-btn="${task.id}">
            ${task.completed ? 'Reopen' : 'Complete'}
          </button>
          <button class="btn btn-sm btn-primary" data-edit-btn="${task.id}">
            Edit
          </button>
          <button class="btn btn-sm btn-danger" data-delete-btn="${task.id}">
            Delete
          </button>
        </div>
      </div>
    `;
  },

  /**
   * Load and display tasks
   */
  loadTasks() {
    this.filterAndDisplayTasks();
    this.displayCompletedTasks();
    this.displayPendingTasks();
    this.displayRecentTasks();
  },

  /**
   * Display recent tasks on dashboard
   */
  displayRecentTasks() {
    let tasks = this.getCurrentUserTasks()
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 3);

    const container = document.getElementById('recentTasksContainer');
    if (!container) return;

    if (tasks.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">📝</div>
          <p>No tasks yet. Create one to get started!</p>
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <div style="display: grid; gap: 1rem;">
        ${tasks.map(task => `
          <div style="padding: 1rem; border-left: 4px solid var(--primary-color); background-color: var(--light-bg); border-radius: 0.5rem; display: flex; justify-content: space-between; align-items: center;">
            <div>
              <div style="font-weight: 600; color: var(--text-dark);">${this.escapeHtml(task.title)}</div>
              <div style="font-size: 0.85rem; color: var(--text-light); margin-top: 0.25rem;">
                <span class="task-priority ${task.priority}" style="margin-right: 0.5rem;">${task.priority.toUpperCase()}</span>
                ${task.completed ? '✓ Completed' : '⏳ Pending'}
              </div>
            </div>
            <button class="btn btn-sm btn-success" data-complete-btn="${task.id}" style="cursor: pointer;">
              ${task.completed ? 'Reopen' : 'Complete'}
            </button>
          </div>
        `).join('')}
      </div>
    `;

    // Add event listeners
    tasks.forEach(task => {
      const completeBtn = container.querySelector(`[data-complete-btn="${task.id}"]`);
      if (completeBtn) {
        completeBtn.addEventListener('click', () => {
          this.toggleTaskCompletion(task.id);
          this.loadTasks();
        });
      }
    });
  },

  /**
   * Notify that tasks have changed (for other modules)
   */
  notifyTasksChanged() {
    // Dispatch custom event
    window.dispatchEvent(new Event('tasksChanged'));
  },

  /**
   * Escape HTML to prevent XSS
   */
  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
};

// Initialize tasks module when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  TasksModule.init();
});

// Listen for tasks changes
window.addEventListener('tasksChanged', () => {
  const analytics = AnalyticsModule;
  if (analytics && analytics.updateAnalytics) {
    analytics.updateAnalytics();
  }
});
