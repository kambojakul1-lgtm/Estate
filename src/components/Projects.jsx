import React, { useState } from "react";
import { assets, projectsData } from "../assets/assets";
import { motion } from 'framer-motion'
const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };
  const handleNext = () => {
    if (currentIndex < projectsData.length - 4) {
      setCurrentIndex(currentIndex + 1);
    }
  };
  return (
    <motion.div
      initial={{opacity:0,x:-200}} transition={{duration:1}} whileInView={{opacity:1,x:0}} viewport={{once:true}}
      className="container mx-auto py-4 pt-20 px-6 md:px-20 lg:px-32 my-20 w-full overflow-hidden"
      id="Projects"
    >
      {/* Heading */}
      <h1 className="text-2xl sm:text-4xl font-bold mb-2 text-center">
        Projects{" "}
        <span className="underline underline-offset-4 decoration-1 font-light">
          Completed
        </span>
      </h1>
      {/* Description */}
      <p className="text-center text-gray-500 mb-8 max-w-80 mx-auto">
        Crafting Spaces, Building Legacies - Explore The World Of Space And
        Time
      </p>
      {/* Navigation Buttons */}
      <div className="flex justify-end items-center mb-8">
        <button
          onClick={handlePrevious}
          disabled={currentIndex === 0}
          className="p-3 bg-gray-200 rounded mr-2 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 transition"
          aria-label="Previous Project"
        >
          <img
            src={assets.left_arrow}
            alt="Previous"
          />
        </button>
        <button
          onClick={handleNext}
          disabled={currentIndex >= projectsData.length - 4}
          className="p-3 bg-gray-200 rounded mr-2 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 transition"
          aria-label="Next Project"
        >
          <img
            src={assets.right_arrow}
            alt="Next"
          />
        </button>
      </div>
      {/* Projects */}
      <div className="overflow-hidden">
        <div
          className="flex gap-8 transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(-${currentIndex * 25}%)`,
          }}
        >
          {projectsData.map((project, index) => (
            <div
              key={index}
              className="relative flex-shrink-0 w-full sm:w-1/4"
            >
              {/* Project Image */}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full mb-14"
              />
              {/* Project Details */}
              <div className="absolute left-0 right-0 bottom-5 flex justify-center">
                <div className="inline-block bg-white w-3/4 px-4 py-2 shadow-md">
                  <h2 className="text-xl font-semibold text-gray-800">
                    {project.title}
                  </h2>
                  <p className="text-gray-500 text-sm">
                    {project.price}
                    <span> | </span>
                    {project.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Projects;