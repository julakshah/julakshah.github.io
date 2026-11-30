"use client";
import React from "react";
import Sidebar from "./Components/sidebar/Sidebar";
import Home from "./Components/home/Home";
import Resume from "./Components/experience/Experience";
import Portfolio from "./Components/projects/Projects";
const page = () => {
  return (
    <>
      <Sidebar />
      <main className="main">
        <Home />
        <Resume />
        <Portfolio />
      </main>
      <footer className="footer" />
    </>
  );
};

export default page;
