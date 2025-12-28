import React, { useState } from "react";

export default function TabsSection() {
  const [tab, setTab] = useState("projects1");

  return (
    <section id="projects" className="tabs-section">
      <h2>My Projects</h2>
      <p>My Name Is Mohamed Mokhtar, I Live In Mansoura, These Is Some Of My Projects</p>
{/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      <div className="tabs-buttons">
        <button onClick={() => setTab("projects1")} className={tab === "projects1" ? "active" : ""}>1st Section</button>
        <button onClick={() => setTab("projects2")} className={tab === "projects2" ? "active" : ""}>2nd Section</button>
      </div>
{/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
    <div className="tabs-content">
      {tab === "projects1" && (
        <div className="projects-grid">
          <div className="project-card project1"><h3>HTML & CSS</h3></div>
          <div className="project-card project2"><h3>JavaScript</h3></div>
          <div className="project-card project3"><h3>React.Js</h3></div>
        </div>
      )}
{/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {tab === "projects2" && (
        <div className="projects-grid">
        <div className="project-card project4"><h3>HTML & CSS</h3></div>
          <div className="project-card project5"><h3>JavaScript</h3></div>
          <div className="project-card project6"><h3>Bootstrap</h3></div>
         </div>  
      )}
    </div>
    </section>
  );
}
