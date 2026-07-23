import axios from "axios";
import React, { useEffect, useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import "./Update.css";

function Update() {
  let [values, setValues] = useState({
    name: "",
    email: "",
    contact: "",
  });

  let { id } = useParams();
  let navigate = useNavigate();

  useEffect(() => {
    const getAPIData = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/users/` + id);
        setValues(res.data);
      } catch (error) {
        console.log(error);
      }
    };
    getAPIData();
  }, [id]);

  const handleUpdate = (e) => {
    e.preventDefault();
    try {
      const res = axios.put(`http://localhost:5000/users/` + id, values);
      // setData(res.data);
      console.log(res);
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };
  const handleChange = (e) => {
    let { name, value } = e.target;
    setValues({ ...values, [name]: value });
  };

  return (
    <div className="update-page">
      <div className="update-card">
        <h1>Upadte User</h1>

        <form>
          {/* Name */}
          <div className="form-group">
            <label>Name:</label>
            <input
              type="text"
              value={values.name || ""}
              name="name"
              placeholder="Enter your name"
              onChange={handleChange}
            />
          </div>

          {/* Email */}
          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={values.email || ""}
              placeholder="Enter your email"
              onChange={handleChange}
            />
          </div>

          {/* Contact */}
          <div className="form-group">
            <label>Contact:</label>
            <input
              type="text"
              name="contact"
              placeholder="Enter your contact"
              value={values.contact || ""}
              onChange={handleChange}
            />
          </div>

          {/* Buttons */}
          <div className="form-buttons">
            <button
              onClick={() => {
                navigate(-1);
              }}
              type="button"
              className="back-btn"
            >
              Back
            </button>

            <button onClick={handleUpdate} type="submit" className="update-btn">
              Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Update;
