import { useState, useEffect } from "react";
import TestimonialCard from "./components/TestimonialCard";
import { testimonials } from "./data/data";
import Navigation from "./components/Navigation";

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentTestimonial = testimonials[currentIndex];
  const handlePrev = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };
  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };
  useEffect(() => {
    const handleKeydown = (event) => {
      if (event.key === "ArrowLeft") {
        handlePrev();
      } else if (event.key === "ArrowRight") {
        handleNext();
      }
    };
    window.addEventListener("keydown", handleKeydown);
    return () => {
      window.removeEventListener("keydown", handleKeydown);
    };
  }, [currentIndex]);

  return (
    <>
      <TestimonialCard
        text={currentTestimonial.text}
        author={currentTestimonial.author}
        title={currentTestimonial.title}
        image={currentTestimonial.img}
        onNextClick={handleNext}
        onPrevClick={handlePrev}
      />
    </>
  );
}

export default App;
