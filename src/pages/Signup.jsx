import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { validateSignup } from "../utils/validation";

const Signup = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword:""
    
  });
  const navigate = useNavigate();
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const error = validateSignup(formData);
    if (error) return alert(error);

    localStorage.setItem("signupUser", JSON.stringify(formData));
    alert("Signup successful");
    navigate("/login");
    
  };
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="w-full max-w-sm bg-white p-6 rounded-lg shadow-lg" >
      <h2 className="text-2xl font-semibold mb-4">Signup</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <input
            type="text"
            name="username"
            className="w-full p-2 border rounded mb-4"
            placeholder="enter your name"
            value={formData.username}
            onChange={handleChange}
          />
        </div>
        <div>
          <input
            type="email"
            name="email"
            className="w-full p-2 border rounded mb-4"
            placeholder="enter your email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>
        
        <div>
          <input
            type="password"
            name="password"
            className="w-full p-2 border rounded mb-4"
            placeholder="enter your password"
            value={formData.password}
            onChange={handleChange}
          />
        </div>
        <div>
          <input
            type="password"
            name="confirmPassword"
            className="w-full p-2 border rounded mb-4"
            placeholder="confirm password"
            value={formData.confirmPassword}
            onChange={handleChange}
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded cursor-pointer"
        >Submit
        </button>
      </form>
      </div>
    </div>
  );
};

export default Signup;
