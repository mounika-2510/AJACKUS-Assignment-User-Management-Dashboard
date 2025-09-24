# User Management Web Application


A React-based user management system that allows users to view, add, edit, and delete user details through a clean and responsive interface.

![User Management App screenshot](https://res.cloudinary.com/drecb9hgv/image/upload/v1758694835/Screenshot_2025-09-24_114611_w5unhi.png)

## Features

### Core Functionality
- **View Users**: Display all users in a table format with ID, Name, Email, and Department
- **Add Users**: Create new user records with form validation
- **Edit Users**: Modify existing user information
- **Delete Users**: Remove users with confirmation dialog
- **Search**: Real-time search across all user fields
- **Filter**: Advanced filtering by first name, last name, email, and department
- **Sort**: Sort users by name, email, or department
- **Pagination**: Customizable page sizes (10, 25, 50, 100 items per page)

### User Interface
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Clean UI**: Simple, professional interface
- **Error Handling**: Error messages and loading states
- **Form Validation**: Client-side validation with error messages
- **Modal Dialogs**: User-friendly forms and popups

## Technology Stack

- **Frontend**: React 18 with Hooks
- **Styling**: Custom CSS with responsive design
- **HTTP Client**: Native Fetch API
- **Build Tool**: Vite
- **Package Manager**: npm

## Installation and Setup

### Prerequisites
- Node.js (version 16 or higher)
- npm package manager

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd user-management-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the application

### Production Build

To create a production build:

```bash
npm run build
```

The built files will be available in the `dist` directory.

## Project Structure

```
src/
├── components/           # React components
│   ├── UserList.jsx     # Main user list component
│   ├── UserForm.jsx     # Add/Edit user form
│   └── FilterPopup.jsx  # Filter dialog
├── services/            # API service layer
│   └── userService.js   # User API calls
├── utils/              # Utility functions
│   └── validation.js   # Form validation logic
├── App.jsx             # Main application component
├── main.jsx            # Application entry point
└── index.css           # Global styles
```

## API Integration

The application integrates with the JSONPlaceholder API:

- **Base URL**: `https://jsonplaceholder.typicode.com`
- **Endpoints Used**:
  - `GET /users` - Fetch all users
  - `GET /users/:id` - Fetch single user
  - `POST /users` - Create new user
  - `PUT /users/:id` - Update user
  - `DELETE /users/:id` - Delete user

**Note**: JSONPlaceholder is a mock API that simulates responses but doesn't persist data changes.

## Key Features Explained

### Search and Filter
- **Real-time Search**: Search across first name, last name, email, and department
- **Advanced Filters**: Filter by specific fields with a dedicated filter popup
- **Combined Functionality**: Search and filters work together

### Pagination
- **Flexible Page Sizes**: Choose from 10, 25, 50, or 100 items per page
- **Navigation**: Previous/Next buttons and page numbers
- **Result Counter**: Shows current viewing range and total results

### Form Validation
- **Required Fields**: All fields are required
- **Email Validation**: Proper email format checking
- **Character Limits**: Minimum length requirements
- **Real-time Feedback**: Errors clear as user types

### Error Handling
- **Network Errors**: Graceful handling of API failures
- **User Feedback**: Clear error messages with retry options
- **Loading States**: Visual feedback during operations

## Browser Support

- **Modern Browsers**: Chrome, Firefox, Safari, Edge (last 2 versions)
- **Mobile Browsers**: iOS Safari, Chrome Mobile
- **Responsive**: Works on screens from 320px to desktop

## Development Challenges and Improvements

### Challenges Faced
- **API Limitations**: JSONPlaceholder doesn't persist changes, requiring local state management
- **Data Enhancement**: Adding department field and better names to mock data
- **Responsive Design**: Ensuring table works well on mobile devices
- **State Management**: Coordinating search, filter, sort, and pagination states

### Future Improvements
Given more time, the following enhancements could be implemented:

#### Technical Improvements
- **Unit Testing**: Test suite with Jest and React Testing Library
- **TypeScript**: Enhanced type safety
- **State Management**: Redux for complex state scenarios
- **Performance**: Virtual scrolling for large datasets

#### Feature Enhancements
- **Bulk Operations**: Select and operate on multiple users
- **Export Functionality**: Export user data to CSV
- **Advanced Search**: Complex query builder
- **User Roles**: Role-based permissions

#### UI/UX Improvements
- **Dark Mode**: Alternative color scheme
- **Drag and Drop**: Reorder functionality
- **Better Mobile**: Improved mobile table experience
- **Animations**: Smooth transitions and loading states

## Assumptions Made

1. **Data Structure**: Enhanced JSONPlaceholder user data with firstName, lastName, and department fields
2. **Validation**: Basic client-side validation is sufficient for this demo
3. **Persistence**: Local state management handles the lack of real data persistence
4. **Browser Support**: Modern browsers with ES6+ support
5. **User Experience**: Simple, clean interface preferred over complex features


*Built with ❤️ for Ajackus*