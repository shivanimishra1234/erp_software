import React, { useState } from "react";
import "./Register.css";

export default function Register() {
  const [formData, setFormData] = useState({
    fullName: "", email: "", phone: "", course: "", branch: "", semester: "",
    enrollmentNumber: "", address: "", parentName: "", parentPhone: "",
    password: "", confirmPassword: ""
  });
  const [errors, setErrors] = useState({});

  const courses = ["B.Tech", "BPharm", "BDS", "MBA", "MCA"];
  const branches = {
    "B.Tech": ["Computer Science", "Mechanical", "Electrical", "Civil"],
    "BPharm": ["Pharmacy"], "BDS": ["Dental Science"], "MBA": ["General", "Finance", "Marketing"],
    "MCA": ["Computer Applications"]
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: "" });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.course) newErrors.course = "Course is required";
    if (!formData.password) newErrors.password = "Password is required";
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = "Passwords do not match";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      alert("Registration submitted for admin approval!");
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2>Student Registration</h2>
<p>Register yourself and wait for admin approval</p>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <input name="fullName" placeholder="Full Name *" value={formData.fullName} onChange={handleChange} required />
            <input name="email" type="email" placeholder="Email *" value={formData.email} onChange={handleChange} required />
            <input name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} />
            <input name="enrollmentNumber" placeholder="Enrollment Number" value={formData.enrollmentNumber} onChange={handleChange} />
            
            <select name="course" value={formData.course} onChange={handleChange} required>
              <option value="">Select Course *</option>
              {courses.map(course => <option key={course} value={course}>{course}</option>)}
            </select>
            
            <select name="branch" value={formData.branch} onChange={handleChange}>
              <option value="">Select Branch</option>
              {formData.course && branches[formData.course]?.map(branch => 
                <option key={branch} value={branch}>{branch}</option>)}
            </select>
            
            <input name="parentName" placeholder="Parent/Guardian Name" value={formData.parentName} onChange={handleChange} />
            <input name="parentPhone" placeholder="Parent Phone" value={formData.parentPhone} onChange={handleChange} />
            <input name="password" type="password" placeholder="Password *" value={formData.password} onChange={handleChange} required />
            <input name="confirmPassword" type="password" placeholder="Confirm Password *" value={formData.confirmPassword} onChange={handleChange} required />
          </div>
          <textarea name="address" placeholder="Address" value={formData.address} onChange={handleChange} rows="3" />
          <button type="submit">Register</button>
          {Object.values(errors).map((error, i) => <div key={i} style={{color: 'red'}}>{error}</div>)}
        </form>
</div>
    </div>
  );
}

