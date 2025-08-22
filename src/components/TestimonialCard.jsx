import React from "react";
import Navigation from "./Navigation";

const TestimonialCard = ({
  text,
  author,
  image,
  title,
  onNextClick,
  onPrevClick,
}) => {
  return (
    <>
      <div className="container">
        <div className="left">
          <div className="text">
            <p>{text}</p>
          </div>
          <div className="author">
            <h3>{author}</h3>
          </div>
          <div className="title">
            <p>{title}</p>
          </div>
        </div>
        <div className="right">
          <img src={image} alt="" />
        </div>
        <div className="navigation">
          <Navigation onNextClick={onNextClick} onPrevClick={onPrevClick} />
        </div>
      </div>
    </>
  );
};

export default TestimonialCard;
