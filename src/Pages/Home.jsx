import React from "react";
import App from "../App";
import { IoBook } from "react-icons/io5";
import { GiOpenBook } from "react-icons/gi";
import { Routes, Route, Link, NavLink, useNavigate } from "react-router-dom";
import { LuLogIn } from "react-icons/lu";
const Home = () => {
  return (
    <div className="home-page">
      <div className="hometop">
        <div className="homeleft">
          <div className="nm">
            Welcome to <div className="nm2">MyLibrary</div>
          </div>
          <h6>
            Your one-stop place to discover, <br />
            read and explore books.
          </h6>
          <button className="homebtn"><NavLink className="nav" to="/Error">Browse Books</NavLink></button>
        </div>
        <div className="homeright">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJeQxEaco7Beo83v_GcvTtcqPW0XiCXVddazOuZrXP6zisJwVaZjxuxRA&s=10" alt="" />
        </div>
      </div>
      <div className="homebottom">
        <div className="card">
          <h1>Huge collection</h1>
          <p>
            Thousands of books <br /> for every reader.
          </p>
        </div>
        <div className="card">
          <h1>All categories</h1>
          <p>
            Fictipon, Non-fiction, <br /> Academic and more.
          </p>
        </div>
        <div className="card">
          <h1>Always available</h1>
          <p>
            Access anytime <br /> Anywhere.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
