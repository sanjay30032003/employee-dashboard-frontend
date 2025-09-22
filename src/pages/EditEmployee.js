import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import EmployeeForm from "../components/EmployeeForm";
import "../styles/EditEmployee.css";

const EditEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employeeData, setEmployeeData] = useState(null);

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const res = await fetch(`http://localhost:5000/employees/${id}`);
        const data = await res.json();
        setEmployeeData(data);
      } catch (error) {
        console.error("Error fetching employee:", error);
      }
    };
    fetchEmployee();
  }, [id]);

  const handleUpdateEmployee = async (formData) => {
    try {
      const body = new FormData();

      // Only append fields with valid values
      Object.keys(formData).forEach((key) => {
        if (formData[key] !== undefined && formData[key] !== null && formData[key] !== "") {
          body.append(key, formData[key]);
        }
      });

      const res = await fetch(`http://localhost:5000/employees/${id}`, {
        method: "PUT",
        body,
      });

      const data = await res.json();
      console.log("Employee updated:", data);
      alert("Employee updated successfully");
      navigate("/employees");
    } catch (error) {
      console.error("Error updating employee:", error);
      alert("Failed to update employee");
    }
  };

  if (!employeeData) return <p>Loading...</p>;

  return (
    <div className="edit-employee-page">
      <h1>Edit Employee</h1>
      <EmployeeForm initialData={employeeData} onSubmit={handleUpdateEmployee} />
    </div>
  );
};

export default EditEmployee;
