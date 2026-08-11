import React from "react";
import App from "../App";
import { IoBook } from "react-icons/io5";
import { GiOpenBook } from "react-icons/gi";
import { Routes, Route, Link, NavLink, useNavigate } from "react-router-dom";
import { LuLogIn } from "react-icons/lu";
const Error = () => {
  return (
    <div className="error-page">
      <div className="eleft">
        <h1>404</h1>
        <h3>Oops! Page Not Found</h3>
        <p>The page you're looking for dosen't exist <br />or has been moved.</p>
        <button className="btn"> <NavLink className="nav" to="/">Go Home</NavLink></button>
      </div>
      <div className="eright">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQK_T_N81N3w2nztO4k-hmxnUuDFO0C91kSyY2761QkDA&s=10" alt="" />
      </div>
    </div>
  );
};

export default Error;
