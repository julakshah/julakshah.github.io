import React from "react";
import "./Experience.css";
import Data from "./Data";
import Card from "./Card";

const CATEGORIES = ["education", "experience"];

const Timeline = ({ items }) => (
  <div className="timeline grid">
    {items.map(({ icon, title, year, desc }) => (
      <Card
        key={`${title}-${year}`}
        icon={icon}
        title={title}
        year={year}
        desc={desc}
      />
    ))}
  </div>
);

const Experience = () => {
  const newestFirst = [...Data].reverse();

  return (
    <section className="experience container section" id="experience">
      <h2 className="section__title">Experience</h2>

      <div className="experience__container grid">
        {CATEGORIES.map((category) => (
          <Timeline
            key={category}
            items={newestFirst.filter((item) => item.category === category)}
          />
        ))}
      </div>
    </section>
  );
};

export default Experience;
