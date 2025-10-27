import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      alert("Please fill all fields");
      return;
    }

    localStorage.setItem("user", JSON.stringify(formData));
    navigate("/dashboard");
  };

  return (
    <div className="flex justify-center items-center h-[100vh] bg-gray-50">
      <div className="bg-white p-10 rounded-xl shadow-lg w-[380px] text-center border">
        <h2 className="text-2xl font-semibold mb-6">Sign up to Continue</h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="email"
            name="email"
            placeholder="Email address"
            className="border p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            onChange={handleChange}
            value={formData.email}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="border p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            onChange={handleChange}
            value={formData.password}
          />
          <button
            type="submit"
            className="bg-orange-500 text-white py-2 rounded-md font-semibold hover:bg-orange-600"
          >
            Sign up
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
