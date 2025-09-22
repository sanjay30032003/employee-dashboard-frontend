import React from 'react';
import { useNavigate } from 'react-router-dom';
import EmployeeForm from '../components/EmployeeForm';
import '../styles/AddEmployee.css';

const AddEmployee = () => {
  const navigate = useNavigate();

  const handleAddEmployee = async (formData) => {
    try {
      const body = new FormData();

      // Only append fields with actual values
      Object.keys(formData).forEach((key) => {
        if (
          formData[key] !== undefined &&
          formData[key] !== null &&
          formData[key] !== ''
        ) {
          body.append(key, formData[key]);
        }
      });

      const response = await fetch('http://localhost:5000/employees', {
        method: 'POST',
        body, // send safe FormData
      });

      const data = await response.json();
      console.log('Employee saved:', data);

      alert('Employee added successfully');
      navigate('/employees');
    } catch (error) {
      console.error('Error saving employee:', error);
      alert('Failed to add employee');
    }
  };

  return (
    <div className="add-employee-page">
      <h1>Add Employee</h1>
      <EmployeeForm onSubmit={handleAddEmployee} />
    </div>
  );
};

export default AddEmployee;