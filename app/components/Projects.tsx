"use client";

import { motion } from "framer-motion";
import { FaGithub, FaShoppingBag, FaUserCircle } from "react-icons/fa";

const projects = [
  {
    title: "Fashion Product Intelligence System",
    icon: <FaShoppingBag />,
    description:
      "Deep Learning powered fashion product classification system built using TensorFlow, CNNs and Streamlit. Trained on the Myntra Fashion Dataset for real-time fashion category prediction.",

    tech: [
      "TensorFlow",
      "CNN",
      "Keras",
      "OpenCV",
      "Streamlit",
      "Computer Vision",
    ],

    metrics: [
      "93.4% Validation Accuracy",
      "14,111 Training Images",
      "7 Fashion Categories",
    ],

    github: "https://github.com/iamSamyakVansh/Fashion-Product-Intelligence-System",
  },

  {
    title: "Face Clustering System",
    icon: <FaUserCircle />,
    description:
      "AI-powered face clustering system using InsightFace, ArcFace embeddings and DBSCAN clustering. Automatically groups images of the same person through deep learning embeddings.",

    tech: [
      "InsightFace",
      "ArcFace",
      "DBSCAN",
      "OpenCV",
      "ONNX Runtime",
      "Streamlit",
    ],

    metrics: [
      "Face Detection",
      "ArcFace Embeddings",
      "Cluster Analytics",
    ],

    github: "https://github.com/iamSamyakVansh/Face-Clustering-System",
  },
];

export default function Projects() {
  return (
    <section className="section" id="projects">

      <motion.h2
        className="section-title"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        FEATURED PROJECTS
      </motion.h2>

      <div className="projects-grid">

        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="project-card"
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            whileHover={{
              y: -10,
            }}
          >

            <div className="project-icon">
              {project.icon}
            </div>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="project-tech">
              {project.tech.map((tech, i) => (
                <span key={i}>{tech}</span>
              ))}
            </div>

            <div className="project-metrics">
              {project.metrics.map((metric, i) => (
                <div key={i}>
                  {metric}
                </div>
              ))}
            </div>

            <a
              href={project.github}
              target="_blank"
              className="project-btn"
            >
              <FaGithub />
              &nbsp; View Repository
            </a>

          </motion.div>
        ))}

      </div>

    </section>
  );
}
