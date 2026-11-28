import { motion } from "framer-motion";
import {
  BrainCircuit,
  Database,
  BarChart3,
  Code2,
  ArrowUpRight,
  GraduationCap,
  Sparkles,
} from "lucide-react";

import "./About.css";

const expertise = [
  {
    icon: BrainCircuit,
    title: "AI & Generative AI",
    description:
      "Building intelligent applications using LLMs, RAG, machine learning, vector databases and Explainable AI.",
    number: "01",
  },
  {
    icon: Database,
    title: "Data Science",
    description:
      "Applying statistics, feature engineering, predictive modeling and model evaluation to solve complex problems.",
    number: "02",
  },
  {
    icon: BarChart3,
    title: "Data Analytics & BI",
    description:
      "Transforming complex datasets into actionable business insights using SQL, Python, Excel, Power BI and DAX.",
    number: "03",
  },
  {
    icon: Code2,
    title: "AI Application Development",
    description:
      "Developing end-to-end AI applications with OpenAI APIs, ChromaDB, Streamlit and interactive interfaces.",
    number: "04",
  },
];

const technologies = [
  "Python",
  "SQL",
  "Machine Learning",
  "Generative AI",
  "LLMs",
  "RAG",
  "OpenAI API",
  "ChromaDB",
  "SHAP",
  "Scikit-learn",
  "Power BI",
  "DAX",
  "Streamlit",
  "Pandas",
  "NumPy",
  "Statistics",
  "Excel",
  "Git & GitHub",
];

const fadeUp = {
  hidden: { opacity: 0, y: 45 },
  visible: { opacity: 1, y: 0 },
};

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-ambient" />

      <div className="about-wrapper">
        <motion.div
          className="about-heading"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <div className="about-eyebrow">
            <span className="about-line" />
            01 / WHO I AM
          </div>

          <h2>
            ABOUT <span>ME</span>
          </h2>

          <p>
            Driven by curiosity. Powered by data.
            Focused on building intelligent AI solutions.
          </p>
        </motion.div>

        <div className="about-main">
          <motion.div
            className="about-introduction"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7 }}
          >
            <div className="about-label">
              <Sparkles size={17} />
              MY INTRODUCTION
            </div>

            <h3>
              Turning Data Into
              <br />
              <span>Intelligence.</span>
            </h3>

            <p>
              I'm Yash Raghav, a Computer Science and
              Data Science graduate passionate about
              Artificial Intelligence, Machine Learning,
              Generative AI and Data Analytics.
            </p>

            <p>
              I build end-to-end AI applications that
              integrate predictive modeling, Large
              Language Models (LLMs), Retrieval-Augmented
              Generation (RAG), vector databases and
              Explainable AI.
            </p>

            <p>
              My flagship project, the AI Customer
              Intelligence System, combines Machine
              Learning, OpenAI GPT-5-mini, SHAP,
              ChromaDB, SQL, Power BI and Streamlit
              to predict customer churn, explain risk
              factors and generate personalized
              retention recommendations.
            </p>

            <p>
              My goal is to transform complex data into
              practical, intelligent and explainable
              solutions that support real-world
              business decisions.
            </p>

            <div className="about-education">
              <div className="about-education-icon">
                <GraduationCap size={24} />
              </div>

              <div>
                <strong>
                  B.Tech — Computer Science & Data Science
                </strong>
                <span>
                  ABES Engineering College | 2026 Graduate
                </span>
              </div>
            </div>

            <a
              href="#projects"
              className="about-project-link"
            >
              Explore My Projects
              <ArrowUpRight size={18} />
            </a>
          </motion.div>

          <div className="about-expertise">
            {expertise.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  className="about-card"
                  key={item.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{
                    once: true,
                    amount: 0.15,
                  }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.1,
                  }}
                  whileHover={{
                    y: -7,
                    transition: { duration: 0.2 },
                  }}
                >
                  <div className="about-card-top">
                    <div className="about-card-icon">
                      <Icon size={25} />
                    </div>

                    <span>{item.number}</span>
                  </div>

                  <h4>{item.title}</h4>

                  <p>{item.description}</p>

                  <div className="about-card-accent" />
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div
          className="about-tech"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <div className="about-tech-heading">
            <span>TECHNOLOGIES I WORK WITH</span>

            <span className="about-tech-decoration">
              CORE TOOLKIT
            </span>
          </div>

          <div className="about-tech-tags">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="about-tech-tag"
              >
                {technology}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;