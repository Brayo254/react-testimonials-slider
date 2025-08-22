import React from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const Navigation = ({ onNextClick, onPrevClick }) => {
  return (
    <>
      <div className="navigation">
        <button
          aria-label="Previous testimonial"
          onClick={onPrevClick}
          className="prev"
        >
          <FaArrowLeft />
        </button>
        <button
          aria-label="Next testimonial"
          onClick={onNextClick}
          className="next"
        >
          <FaArrowRight />
        </button>
      </div>
    </>
  );
};

export default Navigation;
