import React, { useState, useEffect } from "react";
import "../styles/EmployeeForm.css";
import { FaCamera } from "react-icons/fa";

const EmployeeForm = ({ initialData, onSubmit }) => {
  const [formData, setFormData] = useState({
    employee_id: "",
    name: "",
    department: "",
    designation: "",
    project: "",
    type: "Office",
    status: "Permanent",
    photo: null,
  });

  // Initialize form data when editing
  useEffect(() => {
    if (initialData) {
      setFormData({
        employee_id: initialData.employee_id || "",
        name: initialData.name || "",
        department: initialData.department || "",
        designation: initialData.designation || "",
        project: initialData.project || "",
        type: initialData.type || "Office",
        status: initialData.status || "Permanent",
        photo: initialData.photo || null,
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "photo") {
      setFormData({ ...formData, photo: files[0] }); // store file object
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form className="employee-form" onSubmit={handleSubmit}>
      <div className="form-left">
        {/* Photo Upload */}
        <div className="form-group">
          <label>Photo</label>
          <div
            className="photo-box"
            onClick={() => document.getElementById("photoInput").click()}
          >
            {formData.photo ? (
              typeof formData.photo === "string" ? (
                <img
                  src={`http://localhost:5000/uploads/${formData.photo}`}
                  alt={formData.name}
                  className="photo-preview"
                />
              ) : (
                <img
                  src={URL.createObjectURL(formData.photo)}
                  alt={formData.name}
                  className="photo-preview"
                />
              )
            ) : (
              <FaCamera size={30} color="#aaa" />
            )}
          </div>
          <input
            type="file"
            id="photoInput"
            name="photo"
            accept="image/*"
            style={{ display: "none" }}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Department</label>
          <select
            name="department"
            value={formData.department}
            onChange={handleChange}
            required
          >
            <option value="">Select Department</option>
            <option value="Designer">Designer</option>
            <option value="Developer">Developer</option>
            <option value="Tester">Tester</option>
          </select>
        </div>

        <div className="form-group">
          <label>Project</label>
          <input
            type="text"
            name="project"
            value={formData.project}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            required
          >
            <option value="Permanent">Permanent</option>
            <option value="Temporary">Temporary</option>
          </select>
        </div>
      </div>

      <div className="form-right">
        <div className="form-group">
          <label>Employee ID</label>
          <input
            type="text"
            name="employee_id"
            value={formData.employee_id}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Designation</label>
          <input
            type="text"
            name="designation"
            value={formData.designation}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Type</label>
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            required
          >
            <option value="Office">Office</option>
            <option value="Home">Home</option>
          </select>
        </div>
      </div>

      <div className="employee-form-buttons">
        <button type="submit" className="confirm-btn">
          Save
        </button>
      </div>
    </form>
  );
};

export default EmployeeForm;
