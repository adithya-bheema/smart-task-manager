# 📋 TaskHub - Professional Task Management Application

A fully functional, responsive, professional Task Management Web Application built with **HTML, CSS, and Vanilla JavaScript** (no frameworks required).

## ✨ Features

### 🔐 Authentication System
- **User Registration**: Create new accounts with name, email, password validation
- **User Login**: Secure login with email and password verification
- **Session Management**: Persistent login using localStorage
- **Auto-redirect**: Automatic redirect to dashboard if already logged in
- **Logout**: Secure logout functionality with confirmation

### 📊 Professional Dashboard
- **Fixed Sidebar Navigation**: Easy access to all sections
  - Dashboard
  - All Tasks
  - Completed Tasks
  - Pending Tasks
  - Analytics
- **Top Navigation Bar**: Shows current date/time and user information
- **Dark Mode Toggle**: Switch between light and dark themes
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile

### ✅ Task Management System
Complete CRUD operations for tasks:
- **Create Tasks**: Add new tasks with title, description, priority, and due date
- **Read Tasks**: View all tasks with detailed information
- **Update Tasks**: Edit existing tasks and their details
- **Delete Tasks**: Remove tasks with confirmation
- **Mark Complete**: Toggle task completion status

### 🔍 Task Filtering & Sorting
- **Search**: Real-time search across task titles and descriptions
- **Filter by Priority**: High, Medium, Low
- **Filter by Status**: Completed, Pending
- **Sort Options**: 
  - Date (Newest/Oldest)
  - Priority (High to Low / Low to High)

### 📈 Analytics Dashboard
- **Statistics Overview**: Total, Completed, Pending tasks with completion percentage
- **Priority Chart**: Pie chart showing task distribution by priority
- **Status Chart**: Bar chart showing completed vs pending tasks
- **Priority Breakdown**: Detailed count of tasks by priority level
- **Real-time Updates**: Analytics update instantly when tasks change

### 🎨 Professional UI/UX
- **Clean Typography**: Professional font stack with proper hierarchy
- **Consistent Spacing**: Aligned padding and margins throughout
- **Modern Color Palette**: Corporate color scheme with primary, secondary, and accent colors
- **Card-based Layout**: Visual organization using cards and sections
- **Hover Effects**: Interactive feedback on buttons and links
- **Smooth Animations**: Transitions for modals, toasts, and page changes
- **Subtle Shadows**: Depth perception through shadow effects
- **Rounded Corners**: Modern aesthetic with border-radius
- **Dark Mode**: Full dark mode support with toggle

### 🛡️ Data Validation & Error Handling
- **Empty Field Prevention**: Validation for all required inputs
- **Email Validation**: Proper email format checking
- **Password Validation**: Password matching and length requirements
- **Duplicate Email Check**: Prevent duplicate registrations
- **Past Date Prevention**: Cannot select dates in the past
- **Delete Confirmation**: Prevent accidental deletion with confirmation modal
- **Form Error Messages**: Clear, helpful error messages
- **Toast Notifications**: Visual feedback for all user actions
- **No Console Errors**: Clean implementation with proper error handling

### 📱 Responsive Design
- **Mobile First Approach**: Optimized for all screen sizes
- **Responsive Grid**: Flexible layout that adapts to screen size
- **Mobile Menu**: Sidebar collapses on mobile devices
- **Touch Friendly**: Larger buttons and inputs for mobile interaction
- **Optimized Typography**: Readable text on all devices

### 💎 Extra Professional Features
- **Loading States**: Visual feedback during operations
- **Toast Notification System**: Non-intrusive notifications for actions
- **Modal Animations**: Smooth animations for modals
- **Empty States**: Friendly messages when no data is available
- **Footer with Copyright**: Professional footer
- **Clean Favicon**: Custom SVG favicon with checkmark
- **Page Transitions**: Smooth transitions between sections

## 📦 File Structure

```
smart task manager/
├── index.html              # Main dashboard page
├── login.html             # Login page
├── register.html          # Registration page
├── css/
│   └── styles.css         # Complete styling (2000+ lines)
└── js/
    ├── auth.js            # Authentication logic
    ├── dashboard.js       # Dashboard UI and navigation
    ├── tasks.js           # Task CRUD operations
    └── analytics.js       # Analytics and charts
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server or backend required
- Works entirely offline

### Installation

1. **Download/Clone the project**
   ```bash
   git clone <repository-url>
   cd smart-task-manager
   ```

2. **Open in browser**
   - Double-click `login.html` to start
   - Or right-click and select "Open with" → Your preferred browser

### First Time Setup

1. **Create an Account**
   - Click "Create one" on the login page
   - Enter your name, email, password
   - Confirm your password
   - Click "Create Account"

2. **Log In**
   - Use your registered email and password
   - Click "Sign In"

3. **Start Managing Tasks**
   - Dashboard shows overview and quick add form
   - Click "+ New Task" to create detailed tasks
   - Manage tasks in "All Tasks" section
   - View analytics in "Analytics" section

## 💻 Usage Guide

### Creating a Task

1. Click **"+ New Task"** button in the toolbar
2. Fill in the task details:
   - **Title** (required): What needs to be done?
   - **Description** (optional): Additional details
   - **Priority**: High, Medium, or Low
   - **Due Date** (optional): When should it be done?
3. Click **"Save Task"**

### Managing Tasks

- **Complete a Task**: Click the "Complete" button
- **Edit a Task**: Click the "Edit" button
- **Delete a Task**: Click the "Delete" button (confirmation required)
- **Reopen a Task**: Click "Reopen" on completed tasks

### Filtering Tasks

In the "All Tasks" section:
- **Search**: Type to search tasks by title or description
- **Filter by Priority**: Select High, Medium, or Low
- **Filter by Status**: Show only Completed or Pending tasks
- **Sort**: Arrange by date or priority

### Viewing Analytics

1. Click **"Analytics"** in the sidebar
2. View:
   - Total, completed, and pending task counts
   - Completion percentage with progress bar
   - Priority distribution pie chart
   - Status distribution bar chart
   - Detailed priority breakdown

### Dark Mode

Click the **moon icon (🌙)** in the top-right corner to toggle dark mode. Your preference is automatically saved.

## 🔒 Data Storage

All data is stored locally in your browser using **localStorage**:
- User accounts and credentials
- Tasks and their details
- Theme preference
- Session information

**Note**: Data is stored locally and will persist even after closing the browser. Clearing browser data will remove all stored information.

## 🎯 Key Validations

### Registration
- ✓ Name must be at least 2 characters
- ✓ Email must be valid format
- ✓ Email must not be already registered
- ✓ Password must be at least 6 characters
- ✓ Passwords must match

### Login
- ✓ Email and password required
- ✓ Email must be valid format
- ✓ Account must exist
- ✓ Password must be correct

### Tasks
- ✓ Title is required
- ✓ Due date cannot be in the past
- ✓ Deletion requires confirmation

## 📊 Browser Compatibility

- ✅ Chrome/Chromium (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🎨 Customization

### Colors
Edit CSS variables in `css/styles.css` (lines 8-21):
```css
:root {
  --primary-color: #2563eb;
  --success-color: #10b981;
  --danger-color: #ef4444;
  /* ... more colors */
}
```

### Sidebar Width
Adjust `.sidebar` width property in styles.css

### Font Family
Change the font-family in the `body` selector in styles.css

## 🐛 Troubleshooting

### "Cannot find page"
- Make sure you're opening from the correct file path
- Use a local server for best results

### Tasks not saving
- Check if localStorage is enabled in your browser
- Clear browser cache and try again
- Make sure you're logged in

### Charts not displaying
- Ensure Chart.js CDN is accessible (internet connection required)
- Check browser console for errors (F12)

### Dark mode not working
- Clear browser cache
- Ensure JavaScript is enabled

## 📝 Notes

- All data is stored in browser localStorage
- Each user's tasks are isolated (user-specific)
- No data is sent to any server
- Clearing browser data will delete all stored information
- Password is stored in plain text (for demo purposes only)

## 🔐 Security Notes

⚠️ **Important**: This application is a frontend demo. In a production environment:
- Never store passwords in localStorage
- Use proper backend authentication (JWT, OAuth, etc.)
- Implement HTTPS
- Use secure password hashing
- Validate all inputs on the server side

## 📄 License

This project is free to use and modify.

## 🙏 Credits

Built with attention to:
- Clean code principles
- User experience best practices
- Accessibility considerations
- Modern web standards
- Responsive design patterns

---

**Created**: March 1, 2026

**Version**: 1.0

Enjoy organizing your tasks! 🎉
