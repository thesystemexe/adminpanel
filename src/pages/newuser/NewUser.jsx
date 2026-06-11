import React from "react";
import "./NewUser.css";

const NewUser = () => {
  return (
    <div className="newUser">
      <h1 className="newUserTitle">New User</h1>
      <form action="" className="newUserForm">
        <div className="newUserItem">
          <label htmlFor="">Username</label>
          <input type="text" placeholder="Enter ur username" />
        </div>
        <div className="newUserItem">
          <label htmlFor="">Full name</label>
          <input type="text" placeholder="Enter ur Fullname" />
        </div>
        <div className="newUserItem">
          <label htmlFor="">Email</label>
          <input type="text" placeholder="Enter ur email" />
        </div>
        <div className="newUserItem">
          <label htmlFor="">Password</label>
          <input type="text" placeholder="Enter ur password" />
        </div>
        <div className="newUserItem">
          <label htmlFor="">Address</label>
          <input type="text" placeholder="Enter ur Address" />
        </div>
        <div className="newUserItem">
          <label htmlFor="">Contact</label>
          <input type="text" placeholder="Enter ur Contact" />
        </div>
        <div className="newUserItem">
          <label htmlFor="">Gender</label>
          <div className="newUserGender">
            <input
              type="radio"
              name="gender"
              id="male"
              value="male"
              placeholder="Enter ur Contact"
            />
            <label htmlFor="male">Male</label>
            <input
              type="radio"
              name="gender"
              id="female"
              value="female"
              placeholder="Enter ur Contact"
            />
            <label htmlFor="female">female</label>
            <input
              type="radio"
              name="gender"
              id="others"
              value="others"
              placeholder="Enter ur Contact"
            />
            <label htmlFor="others">Others</label>
          </div>
        </div>
        <div className="newUserItem">
          <label htmlFor="">Active</label>
          <select name="active" id="active" className="newUserSelect">
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </div>
        <button className="newUserButton">Create</button>
      </form>
    </div>
  );
};

export default NewUser;
