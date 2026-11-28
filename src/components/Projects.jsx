import { useState } from "react";

import {
  BrainCircuit,
  Activity,
  ArrowUpRight,
  ChevronDown,
  Database,
  Target,
  Layers3,
  CheckCircle2,
  ExternalLink,
  Sparkles,
  BarChart3,
  MessageSquare,
  FileText,
  Globe,
} from "lucide-react";

import "./Projects.css";

const projects = [
  {
    id: 1,
    number: "01",
    category: "GENERATIVE AI & MACHINE LEARNING",
    title: "AI Customer Intelligence System",
    image: "/Projects/churn.jpg",
    icon: BrainCircuit,
    featured: true,

    description:
      "An end-to-end AI-powered customer intelligence platform integrating Machine Learning, Large Language Models, Retrieval-Augmented Generation, Explainable AI, and Business Intelligence to predict customer churn and generate personalized retention strategies.",

    technologies: [
      "Python",
      "Scikit-learn",
      "OpenAI GPT-5-mini",
      "LLM",
      "Generative AI",
      "RAG",
      "ChromaDB",
      "SHAP",
      "Streamlit",
      "Plotly",
      "SQL",
      "SQLite",
      "Power BI",
      "DAX",
      "Pandas",
      "NumPy",
    ],

    metrics: [
      { value: "7,043", label: "Customer Records" },
      { value: "80.55%", label: "Model Accuracy" },
      { value: "84.20%", label: "ROC-AUC" },
      { value: "19", label: "Model Features" },
    ],

    features: [
      {
        icon: BrainCircuit,
        title: "Churn Prediction",
        description:
          "Customer-level churn probability and risk classification using machine learning.",
      },
      {
        icon: BarChart3,
        title: "Explainable AI",
        description:
          "SHAP-based explanations identifying the factors influencing individual predictions.",
      },
      {
        icon: Sparkles,
        title: "Generative AI",
        description:
          "OpenAI GPT-5-mini generates contextual insights and personalized recommendations.",
      },
      {
        icon: Database,
        title: "RAG & Vector Database",
        description:
          "ChromaDB retrieves relevant business knowledge using semantic similarity.",
      },
      {
        icon: MessageSquare,
        title: "AI Customer Chatbot",
        description:
          "Interactive customer-specific conversations grounded in predictions and retrieved knowledge.",
      },
      {
        icon: FileText,
        title: "AI Retention Reports",
        description:
          "Personalized customer retention recommendations with downloadable PDF reports.",
      },
      {
        icon: BarChart3,
        title: "Business Intelligence",
        description:
          "Interactive Power BI dashboards for churn trends, customer segmentation, and risk analysis.",
      },
      {
        icon: Database,
        title: "SQL Analytics",
        description:
          "SQLite-based customer analysis using aggregations, CTEs, window functions, and segmentation.",
      },
    ],

    problem:
      "Customer churn creates revenue loss and increases customer acquisition costs. Traditional predictive models identify high-risk customers but often lack explainability, contextual business knowledge, and actionable retention recommendations.",

    approach: [
      "Clean and preprocess 7,043 telecommunications customer records",
      "Perform exploratory data analysis and SQL-based customer segmentation",
      "Engineer features and evaluate machine learning classification models",
      "Predict individual customer churn probabilities",
      "Explain model predictions using SHAP",
      "Create a business knowledge base for retention strategies",
      "Generate embeddings and store knowledge in ChromaDB",
      "Retrieve relevant context using Retrieval-Augmented Generation",
      "Integrate OpenAI GPT-5-mini for contextual AI responses",
      "Develop an interactive customer intelligence chatbot",
      "Generate personalized downloadable PDF retention reports",
      "Implement background processing and caching",
      "Develop Power BI dashboards and deploy the Streamlit application",
    ],

    outcome:
      "An integrated AI customer intelligence application that combines predictive analytics, explainable machine learning, business knowledge retrieval, and generative AI to support evidence-based customer retention decisions.",

    github:
      "https://github.com/yashraghav-dev/AI-Customer-Churn-Prediction",

    demo:
      "https://ai-customer-churn-prediction-w8adnctn8nhfqk6drenbxt.streamlit.app/",
  },

  {
    id: 2,
    number: "02",
    category: "ARTIFICIAL INTELLIGENCE",
    title: "Lung Cancer Detection",
    image: "/Projects/lung-cancer.jpg",
    icon: Activity,

    description:
      "Exploring machine learning approaches for lung cancer detection through data preprocessing, model development, and predictive analysis.",

    technologies: [
      "Python",
      "Machine Learning",
      "Data Preprocessing",
      "Predictive Modeling",
      "AI",
    ],
    metrics: [
      { value: "ML", label: "Machine Learning" },
      { value: "AI", label: "Healthcare AI" },
      { value: "EDA", label: "Data Analysis" },
      { value: "DL", label: "Deep Learning" },
    ],
    problem:
      "This project investigates how artificial intelligence and machine learning can support the analysis of lung cancer-related data.",

    approach: [
      "Study and prepare the dataset",
      "Perform data preprocessing",
      "Explore important input features",
      "Develop machine learning models",
      "Assess model performance and limitations",
    ],

    outcome:
      "A learning-focused predictive AI project exploring the application of machine learning to healthcare-related data. Not a clinical diagnostic tool.",

    github:
      "https://github.com/yashraghav-dev/Lung-cancer-detection",
  },
];

function ProjectCard({ project }) {
  const [expanded, setExpanded] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const Icon = project.icon;

  return (
    <article
      className={`premium-project-card ${project.featured ? "flagship-project" : ""
        }`}
    >
      {/* PROJECT IMAGE */}
      <div className="premium-project-visual">
        {!imageFailed ? (
          <img
            src={project.image}
            alt={`${project.title} project preview`}
            className="premium-project-image"
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="premium-project-fallback">
            <Icon size={66} strokeWidth={1.2} />
          </div>
        )}

        <div className="premium-project-overlay" />

        <span className="premium-project-number">
          PROJECT {project.number}
        </span>

        {project.featured && (
          <span className="flagship-badge">
            <Sparkles size={14} />
            FLAGSHIP PROJECT
          </span>
        )}

        <div className="premium-project-visual-icon">
          <Icon size={26} />
        </div>
      </div>

      {/* PROJECT CONTENT */}
      <div className="premium-project-content">
        <div className="premium-project-category">
          <Icon size={16} />
          <span>{project.category}</span>
        </div>

        <h3>{project.title}</h3>

        <p className="premium-project-description">
          {project.description}
        </p>

        {/* PROJECT METRICS */}
        {project.metrics && (
          <div className="project-metrics-grid">
            {project.metrics.map((metric) => (
              <div
                className="project-metric"
                key={metric.label}
              >
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        )}

        {/* TECHNOLOGIES */}
        <div className="premium-project-technologies">
          {project.technologies.map((technology) => (
            <span key={technology}>
              {technology}
            </span>
          ))}
        </div>

        {/* ACTION BUTTONS */}
        <div className="premium-project-actions">
          <button
            type="button"
            className="premium-project-details-btn"
            aria-expanded={expanded}
            onClick={() =>
              setExpanded((previous) => !previous)
            }
          >
            {expanded ? "Hide Details" : "View Details"}

            <ChevronDown
              size={17}
              className={expanded ? "rotated" : ""}
            />
          </button>

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="premium-project-demo"
            >
              <Globe size={16} />
              Live Demo
              <ArrowUpRight size={15} />
            </a>
          )}

          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="premium-project-github"
            >
              View on GitHub
              <ExternalLink size={16} />
            </a>
          ) : (
            <span className="premium-project-coming-soon">
              Repository link unavailable
            </span>
          )}
        </div>

        {/* EXPANDABLE DETAILS */}
        {expanded && (
          <div className="premium-project-expanded">

            {/* PROBLEM STATEMENT */}
            <div className="premium-project-detail">
              <div className="premium-project-detail-title">
                <Target size={17} />
                <h4>Problem Statement</h4>
              </div>

              <p>{project.problem}</p>
            </div>

            {/* KEY FEATURES */}
            {project.features && (
              <div className="premium-project-detail">
                <div className="premium-project-detail-title">
                  <Sparkles size={17} />
                  <h4>Key Features</h4>
                </div>

                <div className="project-features-grid">
                  {project.features.map((feature) => {
                    const FeatureIcon = feature.icon;

                    return (
                      <div
                        className="project-feature"
                        key={feature.title}
                      >
                        <div className="project-feature-icon">
                          <FeatureIcon size={21} />
                        </div>

                        <h5>{feature.title}</h5>

                        <p>{feature.description}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* PROJECT WORKFLOW */}
            <div className="premium-project-detail">
              <div className="premium-project-detail-title">
                <Layers3 size={17} />
                <h4>Project Workflow</h4>
              </div>

              <ul>
                {project.approach.map((step) => (
                  <li key={step}>
                    <CheckCircle2 size={15} />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* PROJECT OUTCOME */}
            <div className="premium-project-detail">
              <div className="premium-project-detail-title">
                <Database size={17} />
                <h4>Project Outcome</h4>
              </div>

              <p>{project.outcome}</p>
            </div>

          </div>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="premium-projects-section"
    >
      <div className="premium-projects-container">

        {/* SECTION HEADING */}
        <div className="premium-projects-heading">
          <div className="premium-projects-eyebrow">
            <span className="premium-projects-line" />
            03 / SELECTED WORK
          </div>

          <h2>
            FEATURED <span>PROJECTS</span>
          </h2>

          <p>
            Building intelligent, explainable, and data-driven
            solutions through Generative AI, Large Language
            Models, Retrieval-Augmented Generation, Machine
            Learning, and Business Intelligence.
          </p>
        </div>

        {/* PROJECT CARDS */}
        <div className="premium-projects-grid">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </div>

      </div>
    </section>
  );
}