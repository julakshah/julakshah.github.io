import React from "react";
import Link from "next/link";
import "./Projects.css";
import Menu from "./Menu";

// Reversed once at module level instead of on every render
const newestFirst = [...Menu].reverse();

const Projects = () => {
  return (
    <section className="projects container section" id="projects">
      <h2 className="section__title">Projects</h2>

      <div className="projects__container grid">
        {newestFirst.map(
          ({ id, Image, title, category, description, link }) => (
            <Link href={link || "#"} className="projects__card-link" key={id}>
              <div className="projects__card">
                <div className="projects__thumbnail">
                  <img src={Image} alt={title} className="projects__img" />
                  <div className="projects__mask"></div>
                </div>

                <span className="projects__category">{category}</span>
                <h3 className="projects__title">{title}</h3>
                <p className="projects__desc">{description}</p>
              </div>
            </Link>
          ),
        )}
      </div>
    </section>
  );
};

export default Projects;
