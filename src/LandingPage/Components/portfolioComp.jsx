import React from "react";
import Portfolio from "../landingPageSections/portfolio";

export default function PortfolioComp() {
  const portfolio = [
    {
      id: 1,
      link: "https://github.com/Precious-nwadinobi-damzzy/CareConnect-App-with-react",
      poster: "/careKonectSS.png",
      label: "Care Konect App",
      info: "Modern and responsive website for a medical company",
    },
    {
      id: 2,
      link: "https://github.com/davidcoder123/abia-shuttle",
      poster: "/firstLandingPage.jpg",
      label: "Abia Shuttle App",
      info: " Website for Shuttle in Abia State",
    },
    {
      id: 3,
      link: "https://github.com/Precious-nwadinobi-damzzy/First-assignment-with-Sir-Chibuzo",
      poster: "/othaFooterSS.png",
      label: "OTHA Clone",
      info: "A replica of OTHA website for business",
    },
    {
      id: 4,
      link: "https://github.com/Precious-nwadinobi-damzzy/Catering-app",
      poster: "/hamburger.jpg",
      label: "Catering Website",
      info: "Minimalist website for catering services",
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
