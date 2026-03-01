/**
 * Authentication Module
 * Handles user login, registration, logout, and session management
 */

const AuthModule = {
  /**
   * Initialize authentication system
   */
  init() {
    // Check if user is logged in
    if (!this.isLoggedIn() && !this.isAuthPage()) {
      window.location.href = 'login.html';
      return;
    }

    // If user is logged in on auth page, redirect to dashboard
    if (this.isLoggedIn() && this.isAuthPage()) {
      window.location.href = 'index.html';
      return;
    }

    this.setupLogoutButton();
  },

  /**
   * Check if user is currently logged in
   */
  isLoggedIn() {
    return !!localStorage.getItem('currentUser');
  },

  /**
   * Check if current page is an auth page
   */
  isAuthPage() {
    const currentPage = window.location.pathname;
    return currentPage.includes('login.html') || currentPage.includes('register.html');
  },

  /**
   * Get current logged-in user
   */
  getCurrentUser() {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  },

  /**
   * Logout user
   */
  logout() {
    if (confirm('Are you sure you want to logout?')) {
      localStorage.removeItem('currentUser');
      showToast('Logged out successfully', 'success');
      setTimeout(() => {
        window.location.href = 'login.html';
      }, 1000);
    }
  },

  /**
   * Setup logout button click handler
   */
  setupLogoutButton() {
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => this.logout());
    }
  }
};

/**
 * Display toast notifications
 */
function showToast(message, type = 'info', duration = 3000) {
  const toastContainer = document.getElementById('toastContainer');
  if (!toastContainer) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;

  const icons = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ'
  };

  toast.innerHTML = `
    <div class="toast-icon">${icons[type] || '•'}</div>
    <div class="toast-message">${message}</div>
    <button type="button" class="toast-close">✕</button>
  `;

  toastContainer.appendChild(toast);

  // Close button handler
  toast.querySelector('.toast-close').addEventListener('click', () => {
    toast.remove();
  });

  // Auto remove
  setTimeout(() => {
    toast.remove();
  }, duration);
}

/**
 * Initialize authentication on page load
 */
document.addEventListener('DOMContentLoaded', () => {
  AuthModule.init();
});
