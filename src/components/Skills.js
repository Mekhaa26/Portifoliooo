import React, { useState } from "react";

export default function Skills() {
  const skills = [
    { name: "HTML", value: 95 },
    { name: "CSS", value: 90 },
    { name: "Bootstrap", value: 95 },
    { name: "JavaScript", value: 75 },
    { name: "React", value: 70 },
  ];
  const [index, setIndex] = useState(0);
  const nextSkill = () => {
    setIndex((prev) => (prev + 1) % skills.length);
  };
  const prevSkill = () => {
    setIndex((prev) => (prev - 1 + skills.length) % skills.length);
  };
  return (
    <section className="skills">
      <h1>My Skills</h1>
      <p>You Can See My Skills Here</p>

      <div className="skill-box">
        <button onClick={prevSkill} className="arrow">❮</button>
        <div className="skill-card">
        <div className="progress-circle" style={{ "--percent": skills[index].value }}>
            <div className="inner">
              <h3>{skills[index].name}</h3>
              <p>{skills[index].value}%</p>
              </div>
            </div>
        </div>
        <button onClick={nextSkill} className="arrow">❯</button>
      </div>
    </section>
  );
}