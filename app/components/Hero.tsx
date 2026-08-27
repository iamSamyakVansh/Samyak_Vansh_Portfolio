import RobotBackground from "./RobotBackground";
import {
  FaBrain,
  FaDownload,
  FaGithub,
  FaLinkedin,
  FaRobot,
} from "react-icons/fa";

const stats = [
  { icon: FaBrain, value: "93.4%", label: "CNN Accuracy" },
  { icon: FaRobot, value: "NVIDIA", label: "DGX-A100" },
  { icon: FaBrain, value: "30+", label: "Google Cloud Badges" },
  { icon: FaRobot, value: "AI + CV", label: "Production Systems" },
];

export default function Hero() {
  return (
    <section className="hero-section">
      <RobotBackground />

      <div className="hero-content">
        <div className="hero-tag">
          <FaRobot />
          <span>Associate R&amp;D Engineer &middot; Machine Learning Engineer</span>
        </div>

        <h1 className="hero-name">
          SAMYAK <span>VANSH</span>
        </h1>

        <h2 className="hero-role">
          Artificial Intelligence &middot; Computer Vision &middot; Robotics
        </h2>

        <p className="hero-desc">
          Associate Research &amp; Development Engineer at Black Orange Talent,
          developing AI, Robotics and STEM technologies.
          <br />
          <br />
          Experienced in Machine Learning, Computer Vision, Deep Learning,
          Generative AI and Intelligent Product Development.
          <br />
          <br />
          Worked on NVIDIA DGX-A100 powered AI systems, face recognition
          pipelines, image classification solutions and educational AI products.
        </p>

        <div className="hero-buttons">
          <a
            href="https://github.com/iamSamyakVansh"
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
          >
            <FaGithub />
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/samyak-vansh-11aa83250/"
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
          >
            <FaLinkedin />
            LinkedIn
          </a>

          <a href="/Samyak_Vansh_Resume_2026.pdf" className="btn-secondary">
            <FaDownload />
            Resume
          </a>
        </div>

        <div className="hero-stats">
          {stats.map(({ icon: Icon, value, label }) => (
            <div className="tech-card" key={label}>
              <Icon aria-hidden="true" />
              <h3>{value}</h3>
              <p>{label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="gear gear-left" aria-hidden="true" />
      <div className="gear gear-right" aria-hidden="true" />
    </section>
  );
}
