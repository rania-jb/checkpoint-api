import React, { useEffect, useState } from "react";
import axios from "axios";
import "./UserList.css";

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);
  async function getData() {
    try {
      const result = await axios.get(
        "https://jsonplaceholder.typicode.com/users",
      );
      if (!result) {
        throw new Error(`Response status: ${result.status}`);
      }
      console.log(result);
      setListOfUser(result.data);
    } catch (error) {
      console.error(error.message);
    }
  }

  useEffect(() => {
    getData();
  }, []);

  return (
  <div className="app">
      <h1 className="title">Users Dashboard</h1>

      <div className="cards-container">
        {listOfUser.map((user) => (
          <div className="glass-card" key={user.id}>
            <div className="card-top">
              <div>
                <h2>{user.name}</h2>
                <span className="avatar">@{user.username}</span>
              </div>
            </div>

            <div className="card-body">
              <p><i className="fa-solid fa-envelope"></i> {user.email}</p>
              <p><i className="fa-solid fa-phone"></i> {user.phone}</p>
              <p><i className="fa-solid fa-globe"></i> {user.website}</p>
              <p>
                <i className="fa-solid fa-location-dot"></i>
                {user.address.city}, {user.address.street}
              </p>
            </div>


            <div className="card-footer">
              <h4>{user.company.name}</h4>
              <small>{user.company.catchPhrase}</small>
            </div>
          </div>
        ))}
      </div>
    </div>


  );
};
export default UserList;
