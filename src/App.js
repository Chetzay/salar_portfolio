import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import About from "./components/About";
import Contact from "./components/Contact";

export default function App() {
  const [page, setPage] = useState("home"); // default: Home

  let CurrentPage;
  if (page === "home") CurrentPage = <Hero />;
  if (page === "projects") CurrentPage = <Projects />;
  if (page === "skills") CurrentPage = <Skills />;
  if (page === "about") CurrentPage = <About />;
  if (page === "contact") CurrentPage = <Contact />;

  return (
    <div style={{ background: "#0C1635", minHeight: "100vh" }}>
<Navbar setPage={setPage} activePage={page} />
      {CurrentPage}
    </div>
  );
}
