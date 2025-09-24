import React, { useState, useEffect } from 'react';
import { userService } from '../services/userService';
import UserForm from './UserForm';
import FilterPopup from './FilterPopup';

const UserList = () => {
  // State management for users and UI
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formLoading, setFormLoading] = useState(false);
  
  // Modal states
  const [showUserForm, setShowUserForm] = useState(false);
  const [showFilterPopup, setShowFilterPopup] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  
  // Search, filter, and sort states
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    firstName: '',
    lastName: '',
    email: '',
    department: ''
  });
  const [sortBy, setSortBy] = useState('');
  
  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Load users on component mount
  useEffect(() => {
    loadUsers();
  }, []);

  // Apply filters and search whenever dependencies change
  useEffect(() => {
    applyFiltersAndSearch();
  }, [users, searchTerm, filters, sortBy]);

  const loadUsers = async () => {
    try {
      setLoading(true);
      setError('');
      const userData = await userService.getAllUsers();
      setUsers(userData);
    } catch (err) {
      setError('Failed to load users. Please try again.');
      console.error('Load users error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Main function to apply search, filters, and sorting
  const applyFiltersAndSearch = () => {
    let result = [...users];

    // Apply search functionality
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(user =>
        user.firstName.toLowerCase().includes(term) ||
        user.lastName.toLowerCase().includes(term) ||
        user.email.toLowerCase().includes(term) ||
        user.department.toLowerCase().includes(term)
      );
    }

    // Apply individual filters
    if (filters.firstName) {
      result = result.filter(user =>
        user.firstName.toLowerCase().includes(filters.firstName.toLowerCase())
      );
    }
    if (filters.lastName) {
      result = result.filter(user =>
        user.lastName.toLowerCase().includes(filters.lastName.toLowerCase())
      );
    }
    if (filters.email) {
      result = result.filter(user =>
        user.email.toLowerCase().includes(filters.email.toLowerCase())
      );
    }
    if (filters.department) {
      result = result.filter(user => user.department === filters.department);
    }

    // Apply sorting
    if (sortBy) {
      result.sort((a, b) => {
        const aVal = a[sortBy].toString().toLowerCase();
        const bVal = b[sortBy].toString().toLowerCase();
        return aVal.localeCompare(bVal);
      });
    }

    setFilteredUsers(result);
    setCurrentPage(1); // Reset to first page when filters change
  };

  // Event handlers
  const handleAddUser = () => {
    setSelectedUser(null);
    setShowUserForm(true);
  };

  const handleEditUser = (user) => {
    setSelectedUser(user);
    setShowUserForm(true);
  };

  const handleDeleteUser = async (user) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${user.firstName} ${user.lastName}?`
    );
    
    if (confirmDelete) {
      try {
        setError('');
        await userService.deleteUser(user.id);
        // Remove user from local state
        setUsers(prev => prev.filter(u => u.id !== user.id));
      } catch (err) {
        setError('Failed to delete user. Please try again.');
        console.error('Delete user error:', err);
      }
    }
  };

  const handleFormSubmit = async (userData) => {
    try {
      setFormLoading(true);
      setError('');

      if (selectedUser) {
        // Update existing user
        const updatedUser = await userService.updateUser(selectedUser.id, userData);
        setUsers(prev => prev.map(user => 
          user.id === selectedUser.id ? updatedUser : user
        ));
      } else {
        // Add new user
        const newUser = await userService.createUser(userData);
        setUsers(prev => [...prev, newUser]);
      }

      setShowUserForm(false);
      setSelectedUser(null);
    } catch (err) {
      setError('Failed to save user. Please try again.');
      console.error('Form submit error:', err);
    } finally {
      setFormLoading(false);
    }
  };

  const handleApplyFilters = (newFilters) => {
    setFilters(newFilters);
  };

  // Pagination calculations
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentUsers = filteredUsers.slice(startIndex, endIndex);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Generate pagination buttons
  const renderPaginationButtons = () => {
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
      pages.push(
        <button
          key={i}
          className={`page-btn ${i === currentPage ? 'active' : ''}`}
          onClick={() => handlePageChange(i)}
        >
          {i}
        </button>
      );
    }
    return pages;
  };

  if (loading) {
    return <div className="loading">Loading users...</div>;
  }

  return (
    <div className="container">
      <div className="header">
        <h1>User Management</h1>
        <p>Manage your organization's users and their details</p>
      </div>

      {error && (
        <div className="error">
          {error}
          <button onClick={loadUsers} style={{ marginLeft: '10px' }}>
            Retry
          </button>
        </div>
      )}

      <div className="controls">
        <button className="btn btn-primary" onClick={handleAddUser}>
          + Add User
        </button>
        <button className="btn" onClick={() => setShowFilterPopup(true)}>
          🔍 Filter
        </button>
        <span className="user-count">
          Showing {filteredUsers.length} of {users.length} users
        </span>
      </div>

      <div className="search-container">
        <input
          type="text"
          placeholder="Search by name, email, or department..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="sort-container">
        <label>Sort By: </label>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="sort-select"
        >
          <option value="">Default Order</option>
          <option value="firstName">First Name</option>
          <option value="lastName">Last Name</option>
          <option value="email">Email</option>
          <option value="department">Department</option>
        </select>
      </div>

      {currentUsers.length === 0 ? (
        <div className="no-users">
          {filteredUsers.length === 0 && users.length > 0 ? 
            'No users match your search criteria.' : 
            'No users found. Add some users to get started.'
          }
        </div>
      ) : (
        <>
          <div className="table-container">
            <table className="user-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentUsers.map((user) => (
                  <tr key={user.id}>
                    <td>#{user.id}</td>
                    <td>{user.firstName} {user.lastName}</td>
                    <td>{user.email}</td>
                    <td>{user.department}</td>
                    <td>
                      <div className="actions">
                        <button
                          className="action-btn"
                          onClick={() => handleEditUser(user)}
                        >
                          Edit
                        </button>
                        <button
                          className="action-btn"
                          onClick={() => handleDeleteUser(user)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pagination">
            <div className="pagination-info">
              Showing {startIndex + 1} to {Math.min(endIndex, filteredUsers.length)} of {filteredUsers.length} results
            </div>
            
            <div className="pagination-controls">
              <button
                className="page-btn"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                Previous
              </button>
              {renderPaginationButtons()}
              <button
                className="page-btn"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Next
              </button>
            </div>
            
            <div className="items-per-page">
              <label>Items per page: </label>
              <select
                value={itemsPerPage}
                onChange={(e) => {
                  setItemsPerPage(Number(e.target.value));
                  setCurrentPage(1);
                }}
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
              </select>
            </div>
          </div>
        </>
      )}

      <UserForm
        isOpen={showUserForm}
        onClose={() => {
          setShowUserForm(false);
          setSelectedUser(null);
        }}
        onSubmit={handleFormSubmit}
        user={selectedUser}
        loading={formLoading}
      />

      <FilterPopup
        isOpen={showFilterPopup}
        onClose={() => setShowFilterPopup(false)}
        onApplyFilters={handleApplyFilters}
        currentFilters={filters}
      />
    </div>
  );
};

export default UserList;