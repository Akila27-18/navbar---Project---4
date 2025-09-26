import React from "react";
import Navbar from "./Navbar";

const App = () => {
  return (
    <>
      <Navbar />

      <section id="Home" className="h-screen bg-gradient-to-b from-purple-100 to-purple-200 flex items-center justify-center">
        <h1 className="text-4xl font-bold text-purple-900">Home</h1>
      </section>

      <section id="About" className="h-screen bg-gradient-to-b from-pink-100 to-pink-200 flex items-center justify-center">
        <h1 className="text-4xl font-bold text-pink-900">About</h1>
      </section>

      <section id="Services" className="h-screen bg-gradient-to-b from-red-100 to-red-200 flex items-center justify-center">
        <h1 className="text-4xl font-bold text-red-900">Services</h1>
      </section>

      <section id="Contact" className="h-screen bg-gradient-to-b from-yellow-100 to-yellow-200 flex items-center justify-center">
        <h1 className="text-4xl font-bold text-yellow-900">Contact</h1>
      </section>
    </>
  );
};

export default App;
