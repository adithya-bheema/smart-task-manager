/**
 * Dashboard Module
 * Handles dashboard layout, navigation, and user interface
 */

const DashboardModule = {
  /**
   * Initialize dashboard module
   */
  init() {
    this.setupUser();
    this.setupNavigation();
    this.setupTheme();
    this.updateCurrentDate();
    this.updateStats();

    // Update date every minute
    setInterval(() => this.updateCurrentDate(), 60000);

    // Listen for tasks changes
    window.addEventListener('tasksChanged', () => this.updateStats());
  },

  /**
   * Setup user information
   */
  setupUser() {
    const user = AuthModule.getCurrentUser();
    if (!user) return;

    // Set user name
    const userName = document.getElementById('userName');
    if (userName) {
      userName.textContent = user.name;
    }

    // Set user avatar
    const userAvatar = document.getElementById('userAvatar');
    if (userAvatar) {
      const initials = user.name
        .split(' ')
        .map(n => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
      userAvatar.textContent = initials;
    }
  },

  /**
   * Setup navigation
   */
  setupNavigation() {
    const sidebarLinks = document.querySelectorAll('.sidebar-link');

    sidebarLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();

        // Remove active class from all links
        sidebarLinks.forEach(l => l.classList.remove('active'));

        // Add active class to clicked link
        link.classList.add('active');

        // Get section name
        const section = link.getAttribute('data-section');
        this.switchSection(section);
      });
    });

    // Show dashboard section by default
    this.switchSection('dashboard');
  },

  /**
   * Switch between sections
   */
  switchSection(sectionName) {
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => section.classList.add('hidden'));

    // Show selected section
    const selectedSection = document.getElementById(`${sectionName}-section`);
    if (selectedSection) {
      selectedSection.classList.remove('hidden');
    }

    // Update page title
    const pageTitle = document.getElementById('pageTitle');
    if (pageTitle) {
      const titles = {
        dashboard: 'Dashboard',
        tasks: 'All Tasks',
        completed: 'Completed Tasks',
        pending: 'Pending Tasks',
        analytics: 'Analytics'
      };
      pageTitle.textContent = titles[sectionName] || 'Dashboard';
    }

    // Update active sidebar link
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    sidebarLinks.forEach(link => {
      if (link.getAttribute('data-section') === sectionName) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  },

  /**
   * Setup theme toggle
   */
  setupTheme() {
    const themeToggle = document.getElementById('darkModeToggle');
    if (!themeToggle) return;

    // Load saved theme preference
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
      document.body.classList.add('dark-mode');
      themeToggle.textContent = '☀️';
    } else {
      themeToggle.textContent = '🌙';
    }

    themeToggle.addEventListener('click', () => {
      const isDarkMode = document.body.classList.toggle('dark-mode');

      if (isDarkMode) {
        localStorage.setItem('theme', 'dark');
        themeToggle.textContent = '☀️';
      } else {
        localStorage.setItem('theme', 'light');
        themeToggle.textContent = '🌙';
      }
    });
  },

  /**
   * Update current date and time
   */
  updateCurrentDate() {
    const dateElement = document.getElementById('currentDate');
    if (!dateElement) return;

    const now = new Date();
    const options = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };

    dateElement.textContent = now.toLocaleDateString('en-US', options);
  },

  /**
   * Update dashboard statistics
   */
  updateStats() {
    const tasks = TasksModule.getCurrentUserTasks();

    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.completed).length;
    const pendingTasks = tasks.filter(t => !t.completed).length;
    const completionPercentage = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

    // Update dashboard stats
    this.updateStatElement('totalTasksCount', totalTasks);
    this.updateStatElement('completedTasksCount', completedTasks);
    this.updateStatElement('pendingTasksCount', pendingTasks);
    this.updateStatElement('completionPercentage', completionPercentage + '%');

    // Update progress bar
    const progressBar = document.getElementById('progressBarFill');
    if (progressBar) {
      progressBar.style.width = completionPercentage + '%';
    }

    // Update analytics stats
    this.updateStatElement('analyticsTotal', totalTasks);
    this.updateStatElement('analyticsCompleted', completedTasks);
    this.updateStatElement('analyticsPending', pendingTasks);
    this.updateStatElement('analyticsCompletion', completionPercentage + '%');

    const analyticsProgressBar = document.getElementById('analyticsProgressBar');
    if (analyticsProgressBar) {
      analyticsProgressBar.style.width = completionPercentage + '%';
    }
  },

  /**
   * Update individual stat element
   */
  updateStatElement(elementId, value) {
    const element = document.getElementById(elementId);
    if (element) {
      element.textContent = value;
    }
  }
};

// Initialize dashboard module when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  DashboardModule.init();
});
