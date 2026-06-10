import React from "react";
import { useState } from 'react';
import { toast } from "react-toastify";
import { motion } from "framer-motion";
const Contact = () => {
    

// export default function ContactForm() {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    setResult("Sending...")
    formData.append("access_key", "43a75222-a412-47db-9fef-335fe9fc0e04");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();
    if(data.success){
        // console.log("data",data)
        setResult("");
        toast.success("Form submited successfuly")
    alert("Form submited successfuly")

    event.target.reset();
    }
    else{
        console.log("error",data)
        // alert(data.message)
        toast.error(data.message)
        setResult("")
    }
  };
  return (
    <motion.div
    initial={{ opacity: 0, x: -200 }}
        transition={{ duration: 1 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      id="Contact"
      className="text-center p-6 py-20 lg:px-32 w-full overflow-hidden"
    >
      <h1 className="text-2xl sm:text-4xl font-bold mb-2 text-center">
        Customer
        <span className="underline underline-offset-4 decoration-1 under font-light">
          With Us
        </span>
      </h1>
      <p className="text-center text-gray-500 mb-12 max-w-80 mx-auto">
        Ready to Make a Move? Let's Build Your Future Together
      </p>
      <form onSubmit={onSubmit} className="max-w-2xl mx-auto text-gray-600 pt-8">
        <div className="flex  flex-wrap justify-center gap-6 mt-10">
          <div className="w-full md:w-[49%] text-left">
            Your Name
            <input
              className="w-full border border-gray-300 rounded p-4"
              name="name"
              type="text"
              placeholder="Your Name"
              required
            />
          </div>
          <div className="w-full md:w-[47%] text-left">
            Your Email
            <input
              className="w-full border border-gray-300 rounded p-4"
              name="email"
              type="text"
              placeholder="Your Email"
              required
            />
          </div>
        </div>
        <div className="my-6 text-left">
            message
            <textarea className="w-full border border-gray-300 rounded py-3 px-4 mt-2 h-40 resize-none" name="message" placeholder="Message" required></textarea>
        </div>
        <button className="bg-blue-600 py-2 px-12 mb-10 rounded text-white ">{
            result ? result : "Send Message"}</button>
      </form>
    </motion.div>
  );
};

export default Contact;
