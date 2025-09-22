import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import EmployeeTable from "../components/EmployeeTable";
import { getEmployees } from "../services/employeeService";
import { FaCog, FaBell } from "react-icons/fa";
import "../styles/Employee.css";

const Employee = () => {
  const [employees, setEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const fetchEmployees = async () => {
    const data = await getEmployees();
    setEmployees(data);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleAdd = () => {
    navigate("/add-employee");
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const filteredEmployees = employees.filter(
    (emp) =>
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.employee_id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="employee-page">
      <div className="employee-header">
        <h1>Employees</h1>
        <div className="header-right">
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={handleSearch}
          />
          <button onClick={handleAdd}>Add Employee</button>
          <FaCog
            className="header-icon"
            onClick={() => navigate("/settings")}
          />
          <FaBell
            className="header-icon"
            onClick={() => navigate("/notifications")}
          />
          <img
            src="./Profile.jpg"
            alt="Admin"
            className="header-profile"
          />
        </div>
      </div>

      <EmployeeTable
        employees={filteredEmployees}
        fetchEmployees={fetchEmployees}
      />
    </div>
  );
};

export default Employee;