
import React, { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "./myproject.css";

// Project Images
import drSunnyGupta from "../../assets/images/projectsHome/Drsunnygupta.webp";
import komalParkConnect from "../../assets/images/projectsHome/komal-park-connect.webp";
import chhabildas from "../../assets/images/projectsHome/Chhabildas.webp";
import isInstrutechSolution from "../../assets/images/projectsHome/IS.webp";
import fireSafeServices from "../../assets/images/projectsHome/firesafeservice.webp";
import onyxPigment from "../../assets/images/projectsHome/OnyxPigment.webp";
import bulkFlo from "../../assets/images/projectsHome/BulkFlo.webp";
import jogiSafeTech from "../../assets/images/projectsHome/jogisafetech2.webp";
import rjKapdaaz from "../../assets/images/projectsHome/RJKapdaaz.webp";
import atlanticHotel from "../../assets/images/projectsHome/atlanticHotel.webp";
import hotelRoyal from "../../assets/images/projectsHome/hotelroyal.webp";

// Register GSAP Plugins
gsap.registerPlugin(ScrollTrigger, useGSAP);

// Static Project Data
const projects = [
  {
    id: 1,
    projectIndustry: "Healthcare & Clinical Nutrition",
    projectName: "Dr. Sunny Gupta",
    projectImage: drSunnyGupta,
    projectDescription:
      "A modern, high-performance professional website developed for Dr. Sunny Gupta, a Clinical Dietitian and Metabolic Expert. Built with React.js, JavaScript, and Bootstrap, featuring smooth interactive visual experiences powered by the GSAP Animation Library. The platform is fully responsive, optimized for search engines (SEO), and integrated with Google Analytics for tracking user engagement and reach.",
    projectURL: "https://drsunnygupta.in/",
  },
  {
    id: 2,
    projectIndustry: "Residential Society Management & Community Portal",
    projectName: "Komal Park Connect",
    projectImage: komalParkConnect,
    projectDescription:
      "A modern residential society management portal developed to simplify community administration, member management, monthly collections, maintenance tracking, expenses, and financial records. The dashboard provides administrators with a centralized view of society activities and account logs. Built with a responsive and user-friendly interface for efficient day-to-day management. Developed using React.js, JavaScript, Bootstrap, CSS3, and Supabase for secure data management and authentication.",
    projectURL: "https://komal-park-connect.vercel.app/",
  },
  {
    id: 3,
    projectIndustry: "Textile & Linen Supply",
    projectName: "Chhabildas Enterprise",
    projectImage: chhabildas,
    projectDescription:
      "A modern, responsive corporate website developed for Chhabildas Enterprise, a textile and linen supplier specializing in Home Linen, Hospital Linen, and Hotel Linen. Built with HTML, CSS, Bootstrap, JavaScript, Basic SEO and ASP.NET MVC Framework, the website features a clean product-focused interface designed to showcase the company’s diverse linen solutions. The platform is fully responsive, providing a seamless browsing experience across desktop, tablet, and mobile devices.",
    projectURL: "https://www.chhabildasenterprise.com/",
  },
  {
    id: 4,
    projectIndustry: "Process Instrumentation Industry",
    projectName: "IS Instrutech Solution Pvt. Ltd.",
    projectImage: isInstrutechSolution,
    projectDescription:
      "Developed a responsive corporate website for IS Instrutech Solution Pvt. Ltd., showcasing industrial automation, instrumentation products, engineering services, and project portfolios with an SEO-optimized architecture and user-friendly navigation.",
    projectURL: "https://instrutechsolution.com/",
  },
  {
    id: 5,
    projectIndustry: "Fire Protection Systems & Industrial Safety Solutions",
    projectName: "Jogi Firesafe Service Pvt. Ltd.",
    projectImage: fireSafeServices,
    projectDescription:
      "Developed a responsive corporate website for Jogi Firesafe Service Pvt. Ltd., showcasing fire protection systems, industrial safety solutions, and engineering services with a modern UI, SEO-friendly architecture, and an intuitive user experience.",
    projectURL: "https://jogifiresafeservices.com/",
  },
  {
    id: 6,
    projectIndustry: "Pigment Manufacturing Industry",
    projectName: "ONYX Pigment Pvt. Ltd.",
    projectImage: onyxPigment,
    projectDescription:
      "A corporate website developed for a leading pigment manufacturer based in Gujarat, India. The website presents product information with a structured, professional layout focused on clarity, global reach, and credibility. Built to be responsive and SEO-ready, it supports international visibility while reflecting the company’s ISO and Chemexcil certifications.",
    projectURL: "https://onyxpigment.com/",
  },
  {
    id: 7,
    projectIndustry: "Industrial Logistics & Chemical Equipment Industry",
    projectName: "Bulk Flo Agencies LLP",
    projectImage: bulkFlo,
    projectDescription:
      "A business-focused website developed for a company specializing in spare parts for ISO tanks used in global logistics and chemical transportation. The website clearly presents product offerings, industry expertise, and safety-focused solutions. Designed for performance, accessibility, and clarity, it supports compliance-driven industries and strengthens trust with global clients.",
    projectURL: "https://bulk-flo.com/",
  },
  {
    id: 8,
    projectIndustry: "Process Safety Industry",
    projectName: "JOGI SafeTech Pvt. Ltd.",
    projectImage: jogiSafeTech,
    projectDescription:
      "A professional process safety website built to highlight the company’s commitment to safety, compliance, and operational efficiency. The website features a clean, structured layout with clear navigation for quick access to critical information. Designed to be fast and mobile-friendly, it delivers a smooth and reliable user experience across all devices while reinforcing trust and credibility.",
    projectURL: "https://jogisafetech.com/",
  },
  {
    id: 9,
    projectIndustry: "Textile Industry",
    projectName: "RJ Kapdaaz",
    projectImage: rjKapdaaz,
    projectDescription:
      "A modern textile business website created to showcase high-quality linen and uniform products with clarity and professionalism. The website emphasizes quality, affordability, and timely delivery while catering to hospitality and corporate clients. Built with a responsive and performance-focused layout, it ensures seamless browsing across all devices and strengthens brand reliability.",
    projectURL: "https://rjkapdaaz.com/",
  },
  {
    id: 10,
    projectIndustry: "Hospitality Industry",
    projectName: "Hotel Atlantic",
    projectImage: atlanticHotel,
    projectDescription:
      "A sleek and modern hospitality website template designed to create a refined digital presence for hotels. The layout highlights services and amenities with elegance and simplicity. Built for speed and mobile responsiveness, the template delivers a smooth browsing experience and has been successfully used by multiple hospitality clients.",
    projectURL: "https://eweb247.com/AtlanticHotel/",
  },
  {
    id: 11,
    projectIndustry: "Hospitality Industry",
    projectName: "Hotel Royal",
    projectImage: hotelRoyal,
    projectDescription:
      "A sophisticated multi-property hotel website template designed for hotel chains and group properties. The website maintains a consistent brand identity while allowing each property to showcase its unique offerings. Fully responsive and performance-optimized, it provides a seamless user experience and has been adopted by several hospitality businesses to enhance their online presence.",
    projectURL: "https://eweb247.com/HotelRoyal/",
  },
];

// Individual Project Card Component
const ProjectCard = ({ project }) => {
  return (
    <article className="col-md-12 ProjectCard">
      <div className="row align-items-center">
        <div className="col-lg-6">
          <div className="projectImage">
            <img
              src={project.projectImage}
              alt={`${project.projectName} website preview`}
              className="img-fluid"
              width="614"
              height="425"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div className="col-lg-6">
          <div className="projectDetails">
            <h5>#{project.projectIndustry}</h5>

            <h3>{project.projectName}</h3>

            <p>{project.projectDescription}</p>

            <div className="buttonSection">
              <a
                href={project.projectURL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${project.projectName} website (opens in a new tab)`}
              >
                Discover More

                <i
                  className="fas fa-arrow-up"
                  aria-hidden="true"
                ></i>

                <div className="ButtonBar"></div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

// Main Projects Component
export default function MyProjects() {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      // Respect users who prefer reduced motion
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 1. Heading Animation
        const headerTl = gsap.timeline({
          scrollTrigger: {
            trigger: ".MyProjects",
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
          defaults: {
            ease: "power3.out",
          },
        });

        headerTl
          .fromTo(
            ".headingSection h2",
            {
              y: 35,
              autoAlpha: 0,
            },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.7,
            }
          )
          .fromTo(
            ".headingBar",
            {
              scaleX: 0,
              autoAlpha: 0,
              transformOrigin: "left center",
            },
            {
              scaleX: 1,
              autoAlpha: 1,
              duration: 0.6,
            },
            "-=0.4"
          )
          .fromTo(
            ".headingSection .projectLabel",
            {
              x: 20,
              autoAlpha: 0,
            },
            {
              x: 0,
              autoAlpha: 1,
              duration: 0.5,
            },
            "-=0.4"
          );

        // 2. Individual Project Card Animations
        const cards = gsap.utils.toArray(
          ".ProjectCard",
          containerRef.current
        );

        cards.forEach((card) => {
          gsap.fromTo(
            card,
            {
              y: 40,
              autoAlpha: 0,
            },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.7,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 88%",
                toggleActions: "play none none reverse",
              },
            }
          );
        });
      });

      // Clean up GSAP matchMedia listeners and animations
      return () => mm.revert();
    },
    {
      scope: containerRef,
      dependencies: [],
      revertOnUpdate: true,
    }
  );

  return (
    <div ref={containerRef}>
      <section
        className="MyProjects section-gap"
        id="workMe"
        aria-labelledby="projectsHeading"
      >
        <div className="WrapperContainer">
          <div className="container-fluid">

            {/* Section Heading */}
            <div className="row">
              <div className="col-12 headingSection">
                <h2 id="projectsHeading">
                  Web Wonders I've Built
                </h2>

                <div
                  className="headingBar"
                  aria-hidden="true"
                ></div>

                <label className="projectLabel">
                  Projects
                </label>
              </div>
            </div>

            {/* Project List */}
            <div className="row">
              {projects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                />
              ))}
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}