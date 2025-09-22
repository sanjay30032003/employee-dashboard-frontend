import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { deleteEmployee } from "../services/employeeService";
import { FaEye, FaEdit, FaTrash } from "react-icons/fa";
import ConfirmModal from "./ConfirmModal";
import "../styles/Employee.css";

const EmployeeTable = ({ employees, fetchEmployees }) => {
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const handleDeleteClick = (employee) => {
    setSelectedEmployee(employee);
    setModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (selectedEmployee) {
      await deleteEmployee(selectedEmployee.id);
      fetchEmployees();
      setModalOpen(false);
      setSelectedEmployee(null);
    }
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedEmployee(null);
  };

  return (
    <>
      <table className="employee-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Employee ID</th>
            <th>Department</th>
            <th>Designation</th>
            <th>Project</th>
            <th>Type</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.name}</td>
              <td>{emp.employee_id}</td>
              <td>{emp.department}</td>
              <td>{emp.designation}</td>
              <td>{emp.project}</td>
              <td>{emp.type}</td>
              <td>{emp.status}</td>
              <td className="action-icons">
                <FaEye
                  className="icon view-icon"
                  onClick={() => navigate(`/view-employee/${emp.id}`)}
                />
                <FaEdit
                  className="icon edit-icon"
                  onClick={() => navigate(`/edit-employee/${emp.id}`)}
                />
                <FaTrash
                  className="icon delete-icon"
                  onClick={() => handleDeleteClick(emp)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <ConfirmModal
        isOpen={modalOpen}
        onClose={handleCloseModal}
        onConfirm={handleConfirmDelete}
      />
    </>
  );
};

export default EmployeeTable;
