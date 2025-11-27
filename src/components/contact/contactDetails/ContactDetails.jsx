"use client";

import React from "react";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaGlobe,
} from "react-icons/fa";

const iconMap = {
  FaMapMarkerAlt: <FaMapMarkerAlt />,
  FaPhoneAlt: <FaPhoneAlt />,
  FaEnvelope: <FaEnvelope />,
  FaClock: <FaClock />,
  FaGlobe: <FaGlobe />,
};

const ContactDetails = ({
  title = "Contáctanos",
  items = [],
  sectionBg = "bg-light",
  textColor = "text-dark",
  iconColor = "text-primary",
  titleColor = "text-secondary",
  titleSize = "text-size-5 sm:text-size-6",
  itemSize = "text-size-2 sm:text-size-3",
  iconSize = "text-size-6",
}) => {
  return (
    <section className={`py-spacing-6 px-spacing-2 ${sectionBg}`}>
      <div className="max-w-4xl mx-auto">
        <h2
          className={`section-title text-center mb-spacing-4 ${titleColor} ${titleSize}`}
        >
          {title}
        </h2>
        <ul className="space-y-4">
          {items.map((item, index) => (
            <li
              key={index}
              className={`flex items-start gap-4 ${textColor} ${itemSize}`}
            >
              <span className={`${iconColor} ${iconSize} mt-1`}>
                {iconMap[item.icon]}
              </span>
              <span>{typeof item.text === "string" ? item.text : item.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ContactDetails;
