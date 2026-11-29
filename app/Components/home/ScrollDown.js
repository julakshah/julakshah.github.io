import React from "react";

const ScrollDown = () => {
  return (
    <div className="scroll__down">
      <a href="#projects" className="mouse__wrapper">
        <span className="home__scroll-name">Jump To Projects</span>
        <span className="mouse">
          <span className="wheel"></span>
        </span>
      </a>
    </div>
  );
};

export default ScrollDown;
