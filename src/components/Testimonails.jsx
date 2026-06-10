import React from "react";
import { testimonialsData } from "../assets/assets";
import starticon from "../assets/star_icon.svg";
import { motion } from "framer-motion";
const Testimonails = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      id="Testimonails"
      className="container mx-auto py-10 lg:px-32 w-full overflow-hidden"
    >
      <h1 className="text-2xl sm:text-4xl font-bold mb-2 text-center">
        Customer{" "}
        <span className="underline underline-offset-4 decoration-1 under font-light">
          Testimonails
        </span>
      </h1>
      <p className="text-center text-gray-500 mb-12 max-w-80 mx-auto">
        Real Stories from Those who Found Hoome with Us{" "}
      </p>
      <div className="flex flex-wrap justify-center gap-8">
        {testimonialsData.map((testimonails, index) => (
          <div
            key={index}
            className="max-w-[300px]  shadow-lg rounded px-8 py-12 text-center"
          >
            <img
              className="w-20 h-20 rounded-full mx-auto mb-4 border-hidden"
              src={testimonails.image}
              alt=""
            />
            <h2 className="text-xl text-gray-700 font-medium">
              {testimonails.name}
            </h2>
            <p className="text-gray-500 mb-4 text-sm">{testimonails.title}</p>
            <div className="flex justify-center gap-1 text-red-500 mb-4 ">
              {Array.from({ length: testimonails.rating }, (item, index) => (
                <img key={index} src={starticon} alt="" />
              ))}
            </div>
            <p className="text-gray-600">{testimonails.text}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default Testimonails;
