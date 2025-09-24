import React, { useState, useEffect } from 'react';

const FilterPopup = ({ isOpen, onClose, onApplyFilters, currentFilters }) => {
  const [filters, setFilters] = useState({
    firstName: '',
    lastName: '',
    email: '',
    department: ''
  });

  // Initialize filters when popup opens
  useEffect(() => {
    if (isOpen) {
      setFilters(currentFilters);
    }
  }, [isOpen, currentFilters]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleApplyFilters = (e) => {
    e.preventDefault();
    onApplyFilters(filters);
    onClose();
  };

  const handleClearFilters = () => {
    const clearedFilters = {
      firstName: '',
      lastName: '',
      email: '',
      department: ''
    };
    setFilters(clearedFilters);
    onApplyFilters(clearedFilters);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="filter-popup" onClick={onClose}>
      <div className="filter-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">Filter Users</h3>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleApplyFilters}>
          <div className="form-group">
            <label className="form-label">First Name</label>
            <input
              type="text"
              name="firstName"
              value={filters.firstName}
              onChange={handleInputChange}
              className="form-input"
              placeholder="Filter by first name"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Last Name</label>
            <input
              type="text"
              name="lastName"
              value={filters.lastName}
              onChange={handleInputChange}
              className="form-input"
              placeholder="Filter by last name"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="text"
              name="email"
              value={filters.email}
              onChange={handleInputChange}
              className="form-input"
              placeholder="Filter by email"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Department</label>
            <select
              name="department"
              value={filters.department}
              onChange={handleInputChange}
              className="form-select"
            >
              <option value="">All Departments</option>
              <option value="Engineering">Engineering</option>
              <option value="Marketing">Marketing</option>
              <option value="Sales">Sales</option>
              <option value="Design">Design</option>
              <option value="Product">Product</option>
              <option value="Operations">Operations</option>
              <option value="HR">HR</option>
            </select>
          </div>

          <div className="form-actions">
            <button type="button" className="btn" onClick={handleClearFilters}>
              Clear All
            </button>
            <button type="button" className="btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Apply Filters
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FilterPopup;