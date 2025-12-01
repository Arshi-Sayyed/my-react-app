import React from "react";
import ServiceCard from "./ServiceCard";
import "./Services.css";

const Services = () => {
  const cards = [
    {
      title: "SEO & Digital Marketing",
      image: "seo.jpg",
      description: "Grow your business with digital marketing and advertising solutions."
    },
    {
      title: "Marketing & Branding",
      image: "branding.jpg",
      description: "Creative branding strategies and visual identities for your business."
    },
    {
      title: "Website Development",
      image: "website.png",
      description: "Build clean, fast and functional websites tailored to your goals."
    },
    {
      title: "Web Design",
      image: "website.png",
      description: "Beautiful and responsive UI/UX designs."
    },
    {
      title: "Development",
      image: "seo.jpg",
      description: "Fast, scalable and maintainable code."
    },
    {
      title: "SEO Optimization",
      image: " branding.jpg",
      description: "Improve your website ranking on search engines."
    }
  ];

  return (
    <section className="services-section container">
      <h2>Our Services</h2>

      <div className="services-grid">
        {cards.map((c, i) => (
          <ServiceCard key={i} {...c} />
        ))}
      </div>
    </section>
  );
};

export default Services;
