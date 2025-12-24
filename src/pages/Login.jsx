import React,{useEffect, useState} from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
    const[formData,setFormData]=useState({username:"",password:""})
     const { login } = useAuth();
     const navigate = useNavigate();
     const { user } = useAuth();

    const handleChange=(e)=>{
        setFormData({
            ...formData,
            [e.target.name]:e.target.value
        })
    }
    useEffect(()=>{
      if(user) navigate('/products')
    },[user])
    const submitForm=async(e)=>{
        e.preventDefault()
        const stored = JSON.parse(localStorage.getItem("signupUser"));

        if (!stored || stored.username !== formData.username || stored.password !== formData.password) {
          return alert("Invalid credentials");
        }
        login(stored);
        navigate("/products");
        
    }
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="w-full max-w-sm bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-2xl font-semibold mb-4">Login</h2>

        <form onSubmit={submitForm}>
          <input 
            type="text" 
            name="username"
            placeholder="enter username"
            className="w-full p-2 border rounded mb-4"
            value={formData.username}
            onChange={handleChange}
          />
          
          <input 
            type="password" 
            name="password"
            placeholder="Password"
            className="w-full p-2 border rounded mb-4"
            value={formData.password}
            onChange={handleChange}
          />

          <button 
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded cursor-pointer"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
