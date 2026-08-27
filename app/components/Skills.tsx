"use client";

import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "AI & Machine Learning",
    skills: [
      "TensorFlow",
      "PyTorch",
      "Scikit-Learn",
      "Deep Learning",
      "CNNs",
      "Generative AI",
    ],
  },
  {
    title: "Computer Vision",
    skills: [
      "OpenCV",
      "InsightFace",
      "ArcFace",
      "DeepSORT",
      "Face Recognition",
      "Image Classification",
    ],
  },
  {
    title: "LLM & NLP",
    skills: [
      "Hugging Face",
      "Transformers",
      "LlamaIndex",
      "RAG",
      "NLP",
      "Milvus",
    ],
  },
  {
    title: "MLOps & Deployment",
    skills: [
      "Docker",
      "Kubeflow",
      "TensorRT",
      "ONNX Runtime",
      "Streamlit",
      "Django",
    ],
  },
  {
    title: "Programming",
    skills: [
      "Python",
      "SQL",
      "C",
    ],
  },
  {
    title: "Robotics & Embedded Systems",
    skills: [
      "Arduino",
      "IoT Systems",
      "Sensors",
      "Robotics",
      "Embedded AI",
      "STEM Technologies",
    ],
  },
];

export default function Skills() {
  return (
    <section className="section" id="skills">

      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        TECHNICAL ARSENAL
      </motion.h2>

      <div className="skills-grid">

        {skillCategories.map((category, index) => (
          <motion.div
            key={index}
            className="skill-card"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: index * 0.1,
            }}
            whileHover={{
              y: -10,
              boxShadow: "0 0 30px rgba(255,157,0,.35)",
            }}
          >
            <h3>{category.title}</h3>

            <div className="skill-tags">
              {category.skills.map((skill, skillIndex) => (
                <span
                  key={skillIndex}
                  className="skill-tag"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}

      </div>

    </section>
  );
}