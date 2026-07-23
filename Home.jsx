import { NavLink, useNavigate } from "react-router-dom";
import "./CrudProject.css";
import { useEffect, useState } from "react";
import axios from "axios";

function Home() {
  const [data, setData] = useState([]);
  let navigate = useNavigate();

  useEffect(() => {
    const getAPIData = async () => {
      try {
        const res = await axios.get("http://localhost:5000/users");
        setData(res.data);
        console.log(res);
      } catch (error) {
        console.log(error);
      }
    };
    getAPIData();
  }, []);
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/users/${id}`);
      const updatedData = data.filter((item) => item.id !== id);
      setData(updatedData);
      // console.log(res);
    } catch (error) {
      console.log(error);
    }
    navigate("/");
  };
  return (
    <div className="crud-page">
      <div className="crud-container">
        {/* Heading */}
        <h1>CRUD (Create, Read, Update, Delete) Without Refresh/Reload</h1>

        {/* Add User Button */}
        <NavLink to={"/create"}>
          <button className="add-user-btn">Add User</button>
        </NavLink>

        <hr />

        {/* Top Controls */}
        {/* <div className="table-controls">
          <div className="entries-control">
            <span>Show</span>

            <select>
              <option>10</option>
              <option>25</option>
              <option>50</option>
              <option>100</option>
            </select>

            <span>entries</span>
          </div>

          <div className="search-control">
            <label>Search:</label>
            <input type="text" />
          </div>
        </div> */}

        {/* Table */}
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>
                  # <span>↕</span>
                </th>
                <th>
                  Name <span>↕</span>
                </th>
                <th>
                  Email <span>↕</span>
                </th>
                <th>
                  Contact <span>↕</span>
                </th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {data.map((item, i) => (
                <tr key={i}>
                  <td>
                    {item.id.length >= 5
                      ? item.id.slice(0, 3) + "..."
                      : item.id}
                  </td>
                  <td>{item.name}</td>
                  <td>{item.email}</td>
                  <td>{item.contact}</td>
                  <td className="btns">
                    <NavLink to={`/read/${item.id}`}>
                      <button className="edit-btn">Read</button>
                    </NavLink>
                    <NavLink to={`/update/${item.id}`}>
                      <button className="edit-btn">Edit</button>
                    </NavLink>
                    <button
                      onClick={() => {
                        handleDelete(item.id);
                      }}
                      className="delete-btn"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Bottom */}
        {/* <div className="table-footer">
          <p>Showing 1 to 10 of 30 entries</p>

          <div className="pagination">
            <button>Previous</button>
            <button className="active">1</button>
            <button>2</button>
            <button>3</button>
            <button>Next</button>
          </div>
        </div> */}
      </div>
    </div>
  );
}

export default Home;
