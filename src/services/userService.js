// API service for user management
const API_BASE = 'https://jsonplaceholder.typicode.com';

// Department options for users
const departments = [
  'Engineering', 'Marketing', 'Sales', 'Design', 'Product', 'Operations', 'HR'
];

// Enhanced user names to make data more realistic
const enhancedNames = {
  1: { firstName: 'Arjun', lastName: 'Krishnan' },
  2: { firstName: 'Priya', lastName: 'Venkatesh' },
  3: { firstName: 'Rahul', lastName: 'Nair' },
  4: { firstName: 'Kavya', lastName: 'Menon' },
  5: { firstName: 'Aditya', lastName: 'Sharma' },
  6: { firstName: 'Deepika', lastName: 'Rao' },
  7: { firstName: 'Vikram', lastName: 'Iyer' },
  8: { firstName: 'Ananya', lastName: 'Pillai' },
  9: { firstName: 'Karthik', lastName: 'Reddy' },
  10: { firstName: 'Meera', lastName: 'Sundaram' }
};

// Function to enhance user data with better names and departments
function enhanceUserData(user) {
  const names = enhancedNames[user.id] || { 
    firstName: user.name.split(' ')[0], 
    lastName: user.name.split(' ').slice(1).join(' ') || 'Kumar' 
  };
  
  return {
    ...user,
    firstName: names.firstName,
    lastName: names.lastName,
    department: departments[Math.floor(Math.random() * departments.length)]
  };
}

export const userService = {
  // Fetch all users from API
  async getAllUsers() {
    try {
      const response = await fetch(`${API_BASE}/users`);
      if (!response.ok) {
        throw new Error('Failed to fetch users');
      }
      const users = await response.json();
      return users.map(enhanceUserData);
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  },

  // Get single user by ID
  async getUserById(id) {
    try {
      const response = await fetch(`${API_BASE}/users/${id}`);
      if (!response.ok) {
        throw new Error('Failed to fetch user');
      }
      const user = await response.json();
      return enhanceUserData(user);
    } catch (error) {
      console.error('Error fetching user:', error);
      throw error;
    }
  },

  // Create new user
  async createUser(userData) {
    try {
      const response = await fetch(`${API_BASE}/users`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: `${userData.firstName} ${userData.lastName}`,
          email: userData.email,
          ...userData
        }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to create user');
      }
      
      const newUser = await response.json();
      // Return enhanced user data since JSONPlaceholder doesn't persist our custom fields
      return {
        ...newUser,
        firstName: userData.firstName,
        lastName: userData.lastName,
        department: userData.department
      };
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  },

  // Update existing user
  async updateUser(id, userData) {
    try {
      const response = await fetch(`${API_BASE}/users/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id,
          name: `${userData.firstName} ${userData.lastName}`,
          email: userData.email,
          ...userData
        }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to update user');
      }
      
      const updatedUser = await response.json();
      return {
        ...updatedUser,
        firstName: userData.firstName,
        lastName: userData.lastName,
        department: userData.department
      };
    } catch (error) {
      console.error('Error updating user:', error);
      throw error;
    }
  },

  // Delete user
  async deleteUser(id) {
    try {
      const response = await fetch(`${API_BASE}/users/${id}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        throw new Error('Failed to delete user');
      }
      
      return { success: true };
    } catch (error) {
      console.error('Error deleting user:', error);
      throw error;
    }
  }
};