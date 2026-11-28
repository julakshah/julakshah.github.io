import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLinkedin, faGithub } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";

const SOCIALS = [
  { href: "https://github.com/julakshah", icon: faGithub, label: "GitHub" },
  {
    href: "https://www.linkedin.com/in/julakshah/",
    icon: faLinkedin,
    label: "LinkedIn",
  },
  { href: "mailto:jshah@olin.edu", icon: faEnvelope, label: "Email" },
];

const HeaderSocials = () => {
  return (
    <div className="home__socials">
      {SOCIALS.map(({ href, icon, label }) => {
        const isExternal = href.startsWith("http");
        return (
          <a
            key={label}
            href={href}
            className="home__social-link"
            aria-label={label}
            {...(isExternal && {
              target: "_blank",
              rel: "noopener noreferrer",
            })}
          >
            <FontAwesomeIcon icon={icon} />
          </a>
        );
      })}
    </div>
  );
};

export default HeaderSocials;
