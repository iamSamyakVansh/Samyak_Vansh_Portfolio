"use client";

import { motion } from "framer-motion";

const certifications = [
  {
    title: "Google Cloud Skill Boost",
    details: "30+ Skill Badges • Diamond League",
  },
  {
    title: "Generative AI Certification",
    details: "Google Cloud",
  },
  {
    title: "Machine Learning Training",
    details: "Global Infoventures (NVIDIA Partner)",
  },
];

export default function Certifications() {
  return (
    <section className="section" id="certifications">

      <motion.h2
        className="section-title"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        CERTIFICATIONS
      </motion.h2>

      <div className="cert-grid">

        {certifications.map((cert, index) => (
          <motion.div
            key={index}
            className="cert-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
          >
            <h3>{cert.title}</h3>
            <p>{cert.details}</p>
          </motion.div>
        ))}

      </div>

    </section>
  );
}
