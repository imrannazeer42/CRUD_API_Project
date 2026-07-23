import React, { useState } from "react";
import "./Create.css";
import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";

function Create() {
  let [values, setValues] = useState({
    name: "",
    email: "",
    contact: "",
  });
  let navigate = useNavigate();
  const handleSubmitForm = (e) => {
    e.preventDefault();
    try {
      const res = axios.post("http://localhost:5000/users", values);
      console.log(res.data);
    } catch (error) {
      console.log(error);
    }
    navigate("/");
  };
  return (
    <div className="update-page">
      <div className="update-card">
        <h1>Add User</h1>

        <form>
          {/* Name */}
          <div className="form-group">
            <label>Name:</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              onChange={(e) => setValues({ ...values, name: e.target.value })}
            />
          </div>

          {/* Email */}
          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              onChange={(e) => setValues({ ...values, email: e.target.value })}
            />
          </div>

          {/* Contact */}
          <div className="form-group">
            <label>Contact:</label>
            <input
              type="text"
              name="contact"
              placeholder="Enter your contact"
              onChange={(e) =>
                setValues({ ...values, contact: e.target.value })
              }
            />
          </div>

          {/* Buttons */}
          <div className="form-buttons">
            <NavLink className={"button"}>
              <button
                onClick={() => {
                  navigate(-1);
                }}
                type="button"
                className="back-btn"
              >
                Back
              </button>
            </NavLink>

            <NavLink className={"button"}>
              <button
                onClick={handleSubmitForm}
                type="submit"
                className="update-btn"
              >
                Submit
              </button>
            </NavLink>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Create;
