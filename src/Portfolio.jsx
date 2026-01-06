import React, { Fragment } from "react";
const Portfolio = ({ bio }) => {
  return (
    <Fragment>
      <div className="main-container">
        <h1>Portfolio</h1>
        <div className="container-flex">
          <img
            src="public\profile.jpg"
            alt="profile-photo"
            className="profile"
          />
          <div>
            <h2>Name : Bhavik V Pyarani</h2>
            <br />
            <h2>Bio : {bio}</h2>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default Portfolio;
