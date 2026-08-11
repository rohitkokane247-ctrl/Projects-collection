import React from "react";

const Book = () => {
  return (
    <div className="book-page">
      <div className="title">All books</div>
      <div className="bin">
        <div className="bcard">
          <img src="https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1483412266i/865.jpg" alt="" />
          <h1>The Alchemist</h1>
          <p>
           paulo cohelho
          </p>
          <button className="bookbtn">Add to Cart</button><br /><br />
          <button className="bookbtn2">Intrested</button>
        </div>
        <div className="bcard">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7V_LJxvADLcBodTT6QayChriuS80eV0dFNw-trDZVHw&s=10" alt="" />
          <h1>Atomic Habits</h1>
          <p>
           James Clear
          </p>
          <button className="bookbtn">Add to Cart</button><br /><br />
          <button className="bookbtn2">Intrested</button>
        </div>
        <div className="bcard">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuLYnIcxZaminZcOPcUhFncr-srOCjj2AloojAAqGp0w&s=10" alt="" />
          <h1>The Power</h1>
          <p>
           Joseph Murphy
          </p>
          <button className="bookbtn">Add to Cart</button><br /><br />
          <button className="bookbtn2">Intrested</button>
        </div>
        <div className="bcard">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrejdckr2t9dIRLOhRlcEZ_CAUpL_10477t6WKS87ydQ&s=10" alt="" />
          <h1>The Hunter</h1>
          <p>
           Robert Junior
          </p>
          <button className="bookbtn">Add to Cart</button><br /><br />
          <button className="bookbtn2">Intrested</button>
        </div>
      </div>
    </div>
  );
};

export default Book;
