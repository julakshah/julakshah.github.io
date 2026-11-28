"use client";

import React, { useState } from "react";
import Link from "next/link";
import "./Projects.css";
import Menu from "./Menu";

const ALL = "Everything";
const CATEGORIES = [ALL, "Robotics", "Software", "Integration"];

// Reversed once at module level instead of on every render
const newestFirst = [...Menu].reverse();

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState(ALL);

  const visibleProjects =
    activeCategory === ALL
      ? newestFirst
      : newestFirst.filter(({ category }) => category === activeCategory);

  return (
    <section className="projects container section" id="projects">
      <h2 className="section__title">Projects</h2>

      <div className="projects__filters">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            className={`projects__item ${
              category === activeCategory ? "projects__item--active" : ""
            }`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="projects__container grid">
        {visibleProjects.map(({ id, Image, title, category, link }) => (
          <Link href={link || "#"} className="projects__card-link" key={id}>
            <div className="projects__card">
              <div className="projects__thumbnail">
                <img src={Image} alt={title} className="projects__img" />
                <div className="projects__mask"></div>
              </div>

              <span className="projects__category">{category}</span>
              <h3 className="projects__title">{title}</h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Projects;
