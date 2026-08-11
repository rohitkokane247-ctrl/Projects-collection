import React from "react";
import Home from "./Pages/Home";
import Book from "./Pages/Book";
import About from "./Pages/About";
import Error from "./Pages/Error";
import './Css/App.css'
import './Css/About.css'
import './Css/Book.css'
import './Css/Home.css'
import './Css/Error.css'
import { GiOpenBook } from "react-icons/gi";
import { Routes, Route, Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { LuLogIn } from "react-icons/lu";
const App = () => {
  const location=useLocation();
  return (
    <div>
      <div className="main">
        <div className="hed">
          <GiOpenBook />MyLibrary
        </div>
        {location.pathname!=="/Error"&&(
        <div className="header">
          <NavLink className="nav" to="/">Home</NavLink>
          <NavLink className="nav" to="/Book">Books</NavLink>
          <NavLink className="nav" to="/About">About Us</NavLink>
        </div>
        )}
      </div>
      <Routes>
        <Route path="/" element={<Home></Home>} />
        <Route path="/Book" element={<Book/>} />
        <Route path="/About" element={<About/>} />
        <Route path="/Error" element={<Error />} />
      </Routes>
    </div>
  );
}

export default App;