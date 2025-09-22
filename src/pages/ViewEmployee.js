import React, { useEffect, useState } from 'react'; 
import { useParams } from 'react-router-dom';
import { getEmployeeById } from '../services/employeeService';
import '../styles/EmployeeForm.css'; // Use Add Employee CSS

const ViewEmployee = () => {
  const { id } = useParams();
  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const data = await getEmployeeById(id);
        setEmployee(data);
      } catch (error) {
        console.error('Error fetching employee:', error);
      }
    };
    fetchEmployee();
  }, [id]);

  if (!employee) return <p>Loading...</p>;

  return (
    <div className="add-employee-page">
      <div className="add-employee-header">
        <h2>View Employee</h2>
      </div>

      <div className="add-employee-form-container employee-form">
        {/* Left column */}
        <div className="form-left">
          <div className="form-group">
            <label>Photo</label>
            <div className="photo-box">
              {employee.photo ? (
                <img
                  src={`http://localhost:5000/uploads/${employee.photo}`}
                  alt={employee.name}
                  className="photo-preview"
                />
              ) : (
                <img
                  src="/profile-pic.jpg"
                  alt="Default"
                  className="photo-preview"
                />
              )}
            </div>
          </div>

          <div className="form-group">
            <label>Name</label>
            <p>{employee.name}</p>
          </div>

          <div className="form-group">
            <label>Department</label>
            <p>{employee.department}</p>
          </div>

          <div className="form-group">
            <label>Project</label>
            <p>{employee.project}</p>
          </div>

          <div className="form-group">
            <label>Status</label>
            <p>{employee.status}</p>
          </div>
        </div>

        {/* Right column */}
        <div className="form-right">
          <div className="form-group">
            <label>Employee ID</label>
            <p>{employee.employee_id}</p>
          </div>

          <div className="form-group">
            <label>Designation</label>
            <p>{employee.designation}</p>
          </div>

          <div className="form-group">
            <label>Type</label>
            <p>{employee.type}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewEmployee;