"use client";

import { motion } from "framer-motion";
import { FaBolt, FaBrain, FaGraduationCap, FaTrophy } from "react-icons/fa";

const highlights = [
  {
    icon: FaGraduationCap,
    title: "Education",
    lines: ["B.Tech Computer Science (AI)", "ABES Institute of Technology"],
  },
  {
    icon: FaBrain,
    title: "AI Domains",
    lines: ["Machine Learning", "Computer Vision", "Generative AI"],
  },
  {
    icon: FaBolt,
    title: "Platforms",
    lines: ["NVIDIA DGX-A100", "Docker", "Kubeflow"],
  },
  {
    icon: FaTrophy,
    title: "Achievement",
    lines: ["30+ Google Cloud Badges", "Diamond League"],
  },
];

export default function About() {
  return (
    <section className="section" id="about">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        ABOUT ME
      </motion.h2>

      <motion.div
        className="glass-card"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <p className="about-text">
          I am <strong>Samyak Vansh</strong>, an Associate Research &amp;
          Development Engineer and Machine Learning Engineer passionate about
          turning ambitious ideas into intelligent, real-world products. At
          <strong> Black Orange Talent</strong>, I contribute to the research,
          development and deployment of AI, Robotics and STEM-based educational
          technologies, spanning curriculum design, product validation, testing
          and engaging learning solutions. Previously, I developed
          high-performance AI solutions, computer vision systems and
          GPU-accelerated inference pipelines on NVIDIA DGX-A100 environments
          using TensorRT, Docker and Kubeflow. My work and interests span
          Artificial Intelligence, Computer Vision, Deep Learning, Face
          Recognition, Robotics, Embedded AI, Large Language Models,
          Retrieval-Augmented Generation and intelligent automation systems.
        </p>

        <div className="about-highlights">
          {highlights.map(({ icon: Icon, title, lines }) => (
            <div className="highlight-box" key={title}>
              <h3>
                <Icon aria-hidden="true" />
                {title}
              </h3>
              <p>
                {lines.map((line, index) => (
                  <span key={line}>
                    {line}
                    {index < lines.length - 1 && <br />}
                  </span>
                ))}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
