import React from "react";
import "./WidgetLarge.css";

const WidgetLarge = () => {
  const Button = ({ status }) => {
    return <button className={"lgWidgetButton " + status}>{status}</button>;
  };
  return (
    <div className="largeWidget">
      <span className="largeWidgetTitle">User Transaction</span>
      <table className="lgWidgetTable">
        <tr className="lgWidgetTr">
          <th className="lgWidgetTh">Customer</th>
          <th className="lgWidgetTh">Date</th>
          <th className="lgWidgetTh">Sales</th>
          <th className="lgWidgetTh">Status</th>
        </tr>
        <tr className="lgWidgetTr">
          <td className="lgWidgetUser">
            <img
              src="https://images.pexels.com/photos/4172933/pexels-photo-4172933.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt=""
              className="lgWidgetImg"
            />
            <span className="lgWidgetName">Susan idk</span>
          </td>
          <td className="lgWidgetDate">2 jun 2021</td>
          <td className="lgWidgetAmount">$122.02</td>
          <td className="lgWidgetStatus">
            <Button status="Declined" />
          </td>
        </tr>
        <tr className="lgWidgetTr">
          <td className="lgWidgetUser">
            <img
              src="https://images.pexels.com/photos/4172933/pexels-photo-4172933.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt=""
              className="lgWidgetImg"
            />
            <span className="lgWidgetName">Susan idk</span>
          </td>
          <td className="lgWidgetDate">2 jun 2021</td>
          <td className="lgWidgetAmount">$122.02</td>
          <td className="lgWidgetStatus">
            <Button status="Pending" />
          </td>
        </tr>
        <tr className="lgWidgetTr">
          <td className="lgWidgetUser">
            <img
              src="https://images.pexels.com/photos/4172933/pexels-photo-4172933.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt=""
              className="lgWidgetImg"
            />
            <span className="lgWidgetName">Susan idk</span>
          </td>
          <td className="lgWidgetDate">2 jun 2021</td>
          <td className="lgWidgetAmount">$122.02</td>
          <td className="lgWidgetStatus">
            <Button status="Approved" />
          </td>
        </tr>
        <tr className="lgWidgetTr">
          <td className="lgWidgetUser">
            <img
              src="https://images.pexels.com/photos/4172933/pexels-photo-4172933.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt=""
              className="lgWidgetImg"
            />
            <span className="lgWidgetName">Susan idk</span>
          </td>
          <td className="lgWidgetDate">2 jun 2021</td>
          <td className="lgWidgetAmount">$122.02</td>
          <td className="lgWidgetStatus">
            <Button status="Pending" />
          </td>
        </tr>
        <tr className="lgWidgetTr">
          <td className="lgWidgetUser">
            <img
              src="https://images.pexels.com/photos/4172933/pexels-photo-4172933.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt=""
              className="lgWidgetImg"
            />
            <span className="lgWidgetName">Susan idk</span>
          </td>
          <td className="lgWidgetDate">2 jun 2021</td>
          <td className="lgWidgetAmount">$122.02</td>
          <td className="lgWidgetStatus">
            <Button status="Approved" />
          </td>
        </tr>
      </table>
    </div>
  );
};

export default WidgetLarge;
