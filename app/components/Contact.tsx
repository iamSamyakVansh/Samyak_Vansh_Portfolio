"use client";

import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Contact() {
  return (
    <section className="section" id="contact">

      <h2 className="section-title">
        CONTACT US
      </h2>

      <div className="contact-card">

        <h3>
          Let's Build Intelligent Systems Together
        </h3>

        <p>
          Interested in AI, Machine Learning, Computer Vision,
          Robotics or Research & Development collaborations?
        </p>

        <div className="contact-links">

          <a href="mailto:iamsamyakvansh@gmail.com">
            <FaEnvelope />
            Email
          </a>

          <a
            href="https://www.linkedin.com/in/samyak-vansh-11aa83250/"
            target="_blank"
          >
            <FaLinkedin />
            LinkedIn
          </a>

          <a
            href="https://github.com/iamSamyakVansh"
            target="_blank"
          >
            <FaGithub />
            GitHub
          </a>

        </div>

      </div>

    </section>
  );
}
