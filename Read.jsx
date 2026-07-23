import axios from "axios";
import React, { useEffect, useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";

const Read = () => {
  let [data, setData] = useState([]);
  let { id } = useParams();
  let navigate = useNavigate();

  useEffect(() => {
    const getAPIData = async () => {
      try {
        const res = await axios.get("http://localhost:5000/users/" + id);
        setData(res.data);
        console.log(res);
      } catch (error) {
        console.log(error);
      }
    };
    getAPIData();
  }, [id]);

  const handleUpdate = (e) => {
    e.preventDefault();
    navigate(`/update/${id}`);
  };

  return (
    <div className="update-page">
      <div className="update-card">
        <h1>Details of User</h1>

        <form onSubmit={handleUpdate}>
          {/* Name */}
          <div className="form-group">
            <label>Name:</label>
            <input disabled type="text" value={data.name} />
          </div>

          {/* Email */}
          <div className="form-group">
            <label>Email:</label>
            <input type="email" disabled value={data.email} />
          </div>

          {/* Contact */}
          <div className="form-group">
            <label>Contact:</label>
            <input type="text" disabled value={data.contact} />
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
            <button type="submit" className="update-btn">
              Edit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Read;
