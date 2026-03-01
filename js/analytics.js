/**
 * Analytics Module
 * Handles analytics dashboard, charts, and statistics
 */

const AnalyticsModule = {
  charts: {},

  /**
   * Initialize analytics module
   */
  init() {
    this.updateAnalytics();

    // Listen for tasks changes
    window.addEventListener('tasksChanged', () => this.updateAnalytics());
  },

  /**
   * Update all analytics
   */
  updateAnalytics() {
    this.updatePriorityBreakdown();
    this.updateCharts();
  },

  /**
   * Update priority breakdown
   */
  updatePriorityBreakdown() {
    const tasks = TasksModule.getCurrentUserTasks();

    const highCount = tasks.filter(t => t.priority === 'high').length;
    const mediumCount = tasks.filter(t => t.priority === 'medium').length;
    const lowCount = tasks.filter(t => t.priority === 'low').length;

    document.getElementById('highCount').textContent = highCount;
    document.getElementById('mediumCount').textContent = mediumCount;
    document.getElementById('lowCount').textContent = lowCount;
  },

  /**
   * Update charts
   */
  updateCharts() {
    const tasks = TasksModule.getCurrentUserTasks();

    // Prepare data
    const highCount = tasks.filter(t => t.priority === 'high').length;
    const mediumCount = tasks.filter(t => t.priority === 'medium').length;
    const lowCount = tasks.filter(t => t.priority === 'low').length;

    const completedCount = tasks.filter(t => t.completed).length;
    const pendingCount = tasks.filter(t => !t.completed).length;

    // Update or create priority chart
    this.updatePriorityChart(highCount, mediumCount, lowCount);

    // Update or create status chart
    this.updateStatusChart(completedCount, pendingCount);
  },

  /**
   * Update priority pie chart
   */
  updatePriorityChart(highCount, mediumCount, lowCount) {
    const ctx = document.getElementById('priorityChart');
    if (!ctx) return;

    // Destroy existing chart if it exists
    if (this.charts.priority) {
      this.charts.priority.destroy();
    }

    // Create new chart
    this.charts.priority = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['High Priority', 'Medium Priority', 'Low Priority'],
        datasets: [{
          data: [highCount, mediumCount, lowCount],
          backgroundColor: [
            'rgb(239, 68, 68)',    // danger/red
            'rgb(245, 158, 11)',   // warning/amber
            'rgb(16, 185, 129)'    // success/green
          ],
          borderColor: [
            'rgba(239, 68, 68, 0.2)',
            'rgba(245, 158, 11, 0.2)',
            'rgba(16, 185, 129, 0.2)'
          ],
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              padding: 20,
              font: {
                size: 14
              },
              usePointStyle: true
            }
          },
          tooltip: {
            callbacks: {
              label: (context) => {
                const label = context.label || '';
                const value = context.parsed || 0;
                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                const percentage = ((value / total) * 100).toFixed(1);
                return `${label}: ${value} (${percentage}%)`;
              }
            }
          }
        }
      }
    });
  },

  /**
   * Update status bar chart
   */
  updateStatusChart(completedCount, pendingCount) {
    const ctx = document.getElementById('statusChart');
    if (!ctx) return;

    // Destroy existing chart if it exists
    if (this.charts.status) {
      this.charts.status.destroy();
    }

    // Create new chart
    this.charts.status = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Completed', 'Pending'],
        datasets: [{
          label: 'Tasks',
          data: [completedCount, pendingCount],
          backgroundColor: [
            'rgb(16, 185, 129)',   // success/green
            'rgb(100, 116, 139)'   // slate
          ],
          borderColor: [
            'rgba(16, 185, 129, 0.3)',
            'rgba(100, 116, 139, 0.3)'
          ],
          borderWidth: 2,
          borderRadius: 5
        }]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            callbacks: {
              label: (context) => {
                const value = context.parsed.x;
                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                const percentage = total === 0 ? 0 : ((value / total) * 100).toFixed(1);
                return `${value} tasks (${percentage}%)`;
              }
            }
          }
        },
        scales: {
          x: {
            beginAtZero: true,
            ticks: {
              stepSize: 1
            },
            grid: {
              display: false
            }
          },
          y: {
            grid: {
              display: false
            }
          }
        }
      }
    });
  }
};

// Initialize analytics module when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  AnalyticsModule.init();
});
