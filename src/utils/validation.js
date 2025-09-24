// Form validation utilities

export function validateUser(userData) {
  const errors = {};

  // Validate first name
  if (!userData.firstName || userData.firstName.trim() === '') {
    errors.firstName = 'First name is required';
  } else if (userData.firstName.trim().length < 2) {
    errors.firstName = 'First name must be at least 2 characters';
  }

  // Validate last name
  if (!userData.lastName || userData.lastName.trim() === '') {
    errors.lastName = 'Last name is required';
  } else if (userData.lastName.trim().length < 2) {
    errors.lastName = 'Last name must be at least 2 characters';
  }

  // Email validation with regex pattern
  if (!userData.email || userData.email.trim() === '') {
    errors.email = 'Email is required';
  } else {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(userData.email.trim())) {
      errors.email = 'Please enter a valid email address';
    }
  }

  // Department validation
  if (!userData.department || userData.department.trim() === '') {
    errors.department = 'Department is required';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}

// Helper function to sanitize user input
export function sanitizeInput(input) {
  if (typeof input !== 'string') return input;
  return input.trim();
}