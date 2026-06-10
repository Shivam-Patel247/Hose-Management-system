import React from "react";
import Navabar from "./components/Navabar";
import Header from "./components/Header";
import About from "./components/About";
import Projects from "./components/Projects";
import Testimonails from "./components/Testimonails.jsx";
import Contact from "./components/Contact.jsx";
import { ToastContainer} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from "./components/Footer.jsx";

const App = () => {
  return (
    <div className="w-full overflow-hidden ">
      {/* <Navabar/> */}
      <ToastContainer/>
      <Header />
      <About />
      <Projects />
      <Testimonails />
      <Contact />
      <Footer/>
    </div>
  );
};

export default App;
