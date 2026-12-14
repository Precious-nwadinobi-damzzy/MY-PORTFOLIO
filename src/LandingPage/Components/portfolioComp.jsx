import React from "react";
import Portfolio from "../landingPageSections/portfolio";

export default function PortfolioComp() {
  const portfolio = [
    {
      id: 1,
      link: "https://github.com/Precious-nwadinobi-damzzy/CareConnect-App-with-react",
      poster: "/careKonectSS.png",
      label: "Care Konect App",
      info: "A healthcare web application developed as a collaborative class project.",
      contributions: [
        "Developed the application's pages and frontend components.",
        "Implemented  layouts and visual designs.",
      ],
      technologies: ["React", "JavaScript", "Tailwind CSS"],
    },
    {
      id: 2,
      link: "https://github.com/davidcoder123/abia-shuttle",
      poster: "/firstLandingPage.jpg",
      label: "Abia Shuttle App",
      info: " A transportation web application designed to provide accessible shuttle services.",
      contributions: [
        "Developed the main landing page.",
        "Built the login pages and their user interfaces.",
      ],
      technologies: ["React", "JavaScript", "Tailwind CSS"],
    },
    {
      id: 3,
      link: "https://github.com/Precious-nwadinobi-damzzy/First-assignment-with-Sir-Chibuzo",
      poster: "/othaFooterSS.png",
      label: "OTHA Clone",
      info: "A replica of an existing business website, built as a practical frontend learning project.",
      contributions: [
        "Recreated the website's pages and layouts.",
        "Implemented the visual components and styling.",
      ],
      technologies: ["React", "JavaScript", "Tailwind CSS"],
    },
    {
      id: 4,
      link: "https://github.com/Precious-nwadinobi-damzzy/Catering-app",
      poster: "/hamburger.jpg",
      label: "Catering Website",
      info: "A static catering business website built to practise HTML and CSS fundamentals.",
      contributions: [
        "Built the website's pages and layouts from scratch.",
        "Implemented styling and responsive designs.",
      ],
      technologies: ["HTML", "JavaScript", "Tailwind CSS"],
    },

    // {
    //   id: 5,
    //   link: "https://github.com/Precious-nwadinobi-damzzy/First-assignment-with-Sir-Chibuzo",
    //   poster: "/othaFooterSS.png",
    //   label: "OTHA Clone",
    //   info: "A replica of OTHA website for business",
    // },
  ];

  return (
    <div>
      <Portfolio portfolio={portfolio} />
    </div>
  );
}
