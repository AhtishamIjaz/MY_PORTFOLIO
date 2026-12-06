import { jsPDF } from "jspdf";

export const generatePDF = () => {
  const doc = new jsPDF();
  const pageHeight = doc.internal.pageSize.height;
  const contentWidth = 170;
  const leftMargin = 20;
  let y = 20;

  const checkPageBreak = (heightNeeded: number) => {
    if (y + heightNeeded > pageHeight - 20) {
      doc.addPage();
      y = 20;
    }
  };

  const addHeading = (text: string) => {
    checkPageBreak(15);
    y += 5;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.setTextColor(6, 182, 212); // Primary color
    doc.text(text.toUpperCase(), leftMargin, y);
    y += 2;
    doc.setDrawColor(200, 200, 200);
    doc.setLineWidth(0.5);
    doc.line(leftMargin, y, leftMargin + contentWidth, y);
    doc.setTextColor(0, 0, 0); // Reset color
    y += 6;
  };

  const addSubHeading = (text: string, rightText?: string) => {
    checkPageBreak(8);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text(text, leftMargin, y);
    if (rightText) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.setTextColor(100, 100, 100);
      doc.text(rightText, leftMargin + contentWidth, y, { align: "right" });
      doc.setTextColor(0, 0, 0);
    }
    y += 5;
  };

  const addBody = (text: string, indent = 0, fontSize = 10) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(fontSize);
    const lines = doc.splitTextToSize(text, contentWidth - indent);
    const height = lines.length * (fontSize * 0.45);
    checkPageBreak(height);
    doc.text(lines, leftMargin + indent, y);
    y += height + 2;
  };

  const addBullet = (text: string) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    const lines = doc.splitTextToSize(text, contentWidth - 5);
    const height = lines.length * 4.5;
    checkPageBreak(height);
    doc.text("•", leftMargin, y);
    doc.text(lines, leftMargin + 5, y);
    y += height + 2;
  };

  // --- HEADER ---
  doc.setFont("helvetica", "bold");
  doc.setFontSize(24);
  doc.text("Ahtisham Ijaz", 105, y, { align: "center" });
  y += 8;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("Islamabad / Muzaffarabad, Pakistan | (+92) 314 9799265", 105, y, { align: "center" });
  y += 5;
  doc.text("ahtishamijaz55@gmail.com | linkedin.com/in/ahtisham-ijaz-768213342/", 105, y, { align: "center" });
  y += 5;
  doc.text("github.com/AhtishamIjaz", 105, y, { align: "center" });
  y += 10;

  // --- ABOUT ME ---
  addHeading("Professional Summary");
  addBody("AI Automation Engineer specializing in Python-based automation, agentic AI, large language model (LLM) applications, and retrieval-augmented generation (RAG). Experience developing LangGraph multi-agent workflows, Model Context Protocol (MCP) integrations, REST APIs, and production-oriented AI services using FastAPI, Docker, and AWS.");

  // --- EDUCATION ---
  addHeading("Education");
  addSubHeading("Bachelor of Science in Computer Science", "Oct 2021 - Jun 2025");
  addBody("University of Azad Jammu and Kashmir (UAJK) | CGPA: 3.23 / 4.00");
  addBody("Thesis: RAG-Based LLM Career-Counseling Recommendation System with Conversational Interface");
  
  // --- EXPERIENCE ---
  addHeading("Professional Experience");

  addSubHeading("AI Automation Engineer", "Oct 2026 - Present");
  addBody("Evren AI", 0, 10);
  y += 2;
  addBullet("Develop AI automation workflows and agent-based applications using Python, LLMs, and API integrations.");
  addBullet("Design and iterate on prompt-driven workflows, tool integrations, and reliable automation logic.");
  
  addSubHeading("Junior AI Engineer", "Dec 2025 - Jun 2026");
  addBody("Metropolitan Warehouse & Delivery Corp., USA | Onsite", 0, 10);
  y += 2;
  addBullet("Built state-driven LangGraph agents for routing and dispatch, reducing manual dispatch effort by ~40%.");
  addBullet("Implemented durable checkpoints, human-in-the-loop recovery, and improved SQL-agent schema mapping.");
  addBullet("Deployed Dockerized AI services to AWS ECS/Fargate with S3, CloudWatch, and GitHub Actions CI/CD.");

  addSubHeading("AI / ML Engineer Intern", "Jun 2025 - Aug 2025");
  addBody("ITSOLERA Pvt Ltd", 0, 10);
  y += 2;
  addBullet("Delivered five end-to-end ML projects; improved social-media bot detection precision by 32%.");
  addBullet("Developed multimodal agricultural risk-scoring and CV models for construction progress monitoring.");

  addSubHeading("Machine Learning Lab Assistant", "Nov 2024 - May 2025");
  addBody("University of Azad Jammu and Kashmir (UAJK) | Muzaffarabad, Pakistan", 0, 10);
  y += 2;
  addBullet("Mentored 60+ students in CNNs, NLP, and ML; standardized hands-on lab exercises.");
  addBullet("Automated model benchmarking and grading, reducing faculty evaluation time by ~50%.");

  addSubHeading("AI / ML Engineer Intern", "May 2024 - Jul 2024");
  addBody("Developers Hub Corporation | Remote", 0, 10);
  y += 2;
  addBullet("Built ML pipelines for preprocessing, cross-validation, and prototyped PyTorch/scikit-learn models.");

  // --- PROJECTS ---
  addHeading("Projects");

  addSubHeading("SecureOrder - MCP Server and Agent Ecosystem");
  addBody("Developed an MCP server exposing order-management, catalog, and customer tools to AI agents with granular access boundaries and A2A coordination using Python, FastAPI, PostgreSQL, and Docker.");

  addSubHeading("Vision-Language Model Fine-Tuning");
  addBody("Fine-tuned Qwen2-VL 2B and Gemma 2B on a single NVIDIA T4 using 4-bit QLoRA (~60% lower GPU memory) and built an image-to-LaTeX extraction workflow.");

  addSubHeading("WeatherPro AI - MLOps Pipeline");
  addBody("Built weather-data ingestion and tracked forecasting experiments with MLflow, Evidently AI drift monitoring, retraining triggers, and containerized AWS inference.");
  
  addSubHeading("RAG Career Counseling System (Undergraduate Thesis)");
  addBody("Semantic indexing, ChromaDB retrieval, query clarification, and grounded LLM generation for academic and career guidance.");

  // --- SKILLS ---
  addHeading("Technical Skills");
  
  addSubHeading("AI & Machine Learning");
  addBody("Agentic AI, RAG Systems, LangGraph, LangChain, CrewAI, Prompt Engineering, LLM Fine-Tuning, CNN, RNN, LSTM, Scikit-learn.");
  
  y += 2;
  addSubHeading("MLOps & DevOps");
  addBody("Docker, AWS (EC2, ECR, IAM, VPC), CI/CD (GitHub Actions), MLflow, DVC, Git & GitHub.");

  y += 2;
  addSubHeading("Programming & Databases");
  addBody("Python, FastAPI, Flask, Streamlit, C++, JavaScript, HTML/CSS, ChromaDB, Weaviate, Redis, n8n, MySQL, MongoDB, Power BI.");

  // --- CERTIFICATIONS ---
  addHeading("Certifications");
  addBullet("AI Agent Development");
  addBullet("Large Language Models (LLMs)");
  addBullet("Simplilearn AI/ML Certification");
  addBullet("Generative AI Foundations");
  addBullet("Power BI Data Analysis");
  addBullet("SQL for Data Science");
  addBullet("Vibe Coding / Advanced Development");
  addBullet("Introduction to Cloud Computing | Simplilearn (May 2026)");
  addBullet("RAG Course for Beginners | Simplilearn (May 2026)");
  addBullet("Introduction to Neural Network | Simplilearn (May 2026)");

  doc.save("Ahtisham_Resume.pdf");
};
