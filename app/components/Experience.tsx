"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    role: "Associate Research & Development Engineer",
    company: "Black Orange Talent",
    duration: "Jun 2026 - Present",
    points: [
      "Researching and developing AI, Robotics and STEM educational technologies.",
      "Building Generative AI, Machine Learning and Robotics learning modules.",
      "Leading product validation, testing and deployment initiatives.",
      "Developing innovative AI-powered educational solutions.",
    ],
  },
  {
    role: "Product Development & Training Intern",
    company: "Black Orange Talent",
    duration: "Dec 2025 - Jun 2026",
    points: [
      "Designed intelligent systems using Python, Arduino and embedded technologies.",
      "Supported AI and Robotics product development initiatives.",
      "Created curriculum modules and hands-on project experiences.",
      "Conducted AI, Robotics and Emerging Technology workshops.",
    ],
  },
  {
    role: "Machine Learning Trainee (NVIDIA DGX-A100)",
    company: "Global Infoventures",
    duration: "Sep 2023 - Jun 2025",
    points: [
      "Developed machine learning solutions on NVIDIA DGX-A100 infrastructure.",
      "Built computer vision and multi-person face recognition systems.",
      "Optimized inference pipelines using TensorRT.",
      "Worked with Docker and Kubeflow for deployment workflows.",
    ],
  },
];

export default function Experience() {
  return (
    <section className="section" id="experience">

      <motion.h2
        className="section-title"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        EXPERIENCE
      </motion.h2>

      <div className="timeline">

        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            className="timeline-card"
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.2 }}
          >
            <div className="timeline-dot"></div>

            <h3>{exp.role}</h3>

            <h4>{exp.company}</h4>

            <span>{exp.duration}</span>

            <ul>
              {exp.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>

          </motion.div>
        ))}

      </div>

    </section>
  );
}