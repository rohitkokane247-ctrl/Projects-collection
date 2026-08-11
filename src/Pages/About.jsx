import React from 'react'

const About = () => {
  return (
    <div className="about-page">
      <div className="atop">
        <div className="atopleft">
          <h1>About MyLibrary</h1>
          <p>MyLibrary is a digital library platform that <br /> connects readers with a vast collection of <br /> books from various genres and categories. <br /> <br /> Our mission is to promote reading and make <br /> knowledge accessible to everyone,everywhere.</p>
        </div>
        <div className="atopright">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlPBRgx9mBNY6TFAji-VsbMHyf_J8iTwVM09Kuc7kDOQ&s=10" alt="" />
        </div>
      </div>
    <div className="abottom">
       <div className="card">
          <h1>Our Collection</h1>
          <p>
            We offer thousands of books <br /> across multiple categories.
          </p>
        </div>
        <div className="card">
          <h1>Our Vision</h1>
          <p>
           To build community of  <br /> lifelong readers.
          </p>
        </div>
        <div className="card">
          <h1>Quality & Trust</h1>
          <p>
           We ensure quality content <br /> and safe reading experience.
          </p>
        </div>
         <div className="card">
          <h1>24/7 Support</h1>
          <p>
            We are here to help you <br /> anytime, anywhere.
          </p>
        </div>
    </div>
    </div>
  )
}

export default About