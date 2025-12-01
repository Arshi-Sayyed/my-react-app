import React from "react";

const ServiceCard = ({ title, image, description }) => {
  return (
    <div className="service-card">
      {image && <img src={image} alt={title} className="service-image" />}
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
};

export default ServiceCard;
