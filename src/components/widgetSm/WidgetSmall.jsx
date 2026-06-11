import React from "react";
import "./WidgetSmall.css";
import VisibilityIcon from "@mui/icons-material/Visibility";

const WidgetSmall = () => {
  return (
    <div className="smallWidget">
      <span className="smallWidgetTitle">New Join Members</span>
      <ul className="smallWidgetList">
        <li className="smallWidgetItemList">
          <img
            src="https://images.pexels.com/photos/3992656/pexels-photo-3992656.png?auto=compress&cs=tinysrgb&dpr=2&w=500"
            alt=""
            className="smallWidgetImg"
          />
          <div className="userInfo">
            <span className="smallWidgetUser">User name</span>
            <span className="smallWidgetPosition">Software Engineer </span>
          </div>
          <button className="smallWidgetBtn">
            <VisibilityIcon className="smallWidgetIcon" />
            View
          </button>
        </li>
      </ul>
      <ul className="smallWidgetList">
        <li className="smallWidgetItemList">
          <img
            src="https://images.pexels.com/photos/3992656/pexels-photo-3992656.png?auto=compress&cs=tinysrgb&dpr=2&w=500"
            alt=""
            className="smallWidgetImg"
          />
          <div className="userInfo">
            <span className="smallWidgetUser">User name</span>
            <span className="smallWidgetPosition">Software Engineer </span>
          </div>
          <button className="smallWidgetBtn">
            <VisibilityIcon className="smallWidgetIcon" />
            View
          </button>
        </li>
      </ul>
      <ul className="smallWidgetList">
        <li className="smallWidgetItemList">
          <img
            src="https://images.pexels.com/photos/3992656/pexels-photo-3992656.png?auto=compress&cs=tinysrgb&dpr=2&w=500"
            alt=""
            className="smallWidgetImg"
          />
          <div className="userInfo">
            <span className="smallWidgetUser">User name</span>
            <span className="smallWidgetPosition">Software Engineer </span>
          </div>
          <button className="smallWidgetBtn">
            <VisibilityIcon className="smallWidgetIcon" />
            View
          </button>
        </li>
      </ul>
      <ul className="smallWidgetList">
        <li className="smallWidgetItemList">
          <img
            src="https://images.pexels.com/photos/3992656/pexels-photo-3992656.png?auto=compress&cs=tinysrgb&dpr=2&w=500"
            alt=""
            className="smallWidgetImg"
          />
          <div className="userInfo">
            <span className="smallWidgetUser">User name</span>
            <span className="smallWidgetPosition">Software Engineer </span>
          </div>
          <button className="smallWidgetBtn">
            <VisibilityIcon className="smallWidgetIcon" />
            View
          </button>
        </li>
      </ul>
      <ul className="smallWidgetList">
        <li className="smallWidgetItemList">
          <img
            src="https://images.pexels.com/photos/3992656/pexels-photo-3992656.png?auto=compress&cs=tinysrgb&dpr=2&w=500"
            alt=""
            className="smallWidgetImg"
          />
          <div className="userInfo">
            <span className="smallWidgetUser">User name</span>
            <span className="smallWidgetPosition">Software Engineer </span>
          </div>
          <button className="smallWidgetBtn">
            <VisibilityIcon className="smallWidgetIcon" />
            View
          </button>
        </li>
      </ul>
    </div>
  );
};

export default WidgetSmall;
