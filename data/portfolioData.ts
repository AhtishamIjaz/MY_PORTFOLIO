export const portfolioData = {
  name: "Ahtisham Ijaz",
  title: "AI Automation Engineer | Agentic AI | LLM Applications",
  tagline: "Building AI systems that don’t just work in notebooks — but scale in the real world.",
  summary: "AI Automation Engineer specializing in Python-based automation, agentic AI, large language model (LLM) applications, and retrieval-augmented generation (RAG). Experience developing LangGraph multi-agent workflows, Model Context Protocol (MCP) integrations, REST APIs, and production-oriented AI services using FastAPI, Docker, and AWS.",
  
  skills: [
    {
      category: "AI Agents & Automation",
      items: [
        "LangGraph & Multi-Agent Workflows",
        "LangChain & RAG Systems",
        "Model Context Protocol (MCP) & A2A",
        "CrewAI & n8n",
        "Tool Calling & Prompt Engineering"
      ]
    },
    {
      category: "Machine Learning & Deep Learning",
      items: [
        "PyTorch & TensorFlow",
        "Hugging Face Transformers",
        "LoRA / QLoRA & Unsloth",
        "Scikit-learn, CNNs, RNNs, LSTMs",
        "YOLO & Computer Vision"
      ]
    },
    {
      category: "Cloud, APIs & MLOps",
      items: [
        "AWS (EC2, ECS/Fargate, ECR, S3, CloudWatch)",
        "Docker & CI/CD (GitHub Actions)",
        "FastAPI, Flask, vLLM, Ollama, Streamlit",
        "MLflow, DVC, Evidently AI"
      ]
    },
    {
      category: "Languages & Databases",
      items: [
        "Python, SQL, JavaScript, TypeScript, C++, Bash",
        "PostgreSQL, MySQL, Redis",
        "Pinecone, ChromaDB, Weaviate, FAISS"
      ]
    }
  ],

  projects: [
    {
      id: "secureorder-pro",
      title: "SecureOrder - MCP Server and Agent Ecosystem",
      subtitle: "Python, MCP, FastAPI, PostgreSQL, Docker",
      description: "Developed an MCP server exposing order-management, catalog, and customer tools to AI agents with granular access boundaries; supported agent-to-agent coordination and tool execution.",
      techStack: ["Python", "MCP", "FastAPI", "PostgreSQL", "Docker"],
      image: "https://images.unsplash.com/photo-1633158829585-23ba8f7c8caf?q=80&w=2070&auto=format&fit=crop"
    },
    {
      id: "llm-fine-tuning-pipeline",
      title: "Vision-Language Model Fine-Tuning",
      subtitle: "Qwen2-VL 2B, Gemma 2B, PyTorch, LoRA/QLoRA",
      description: "Fine-tuned vision-language models on a single NVIDIA T4 using 4-bit quantization, reducing GPU memory usage by approximately 60%; developed image-to-LaTeX extraction for mathematical content.",
      techStack: ["Qwen2-VL 2B", "Gemma 2B", "PyTorch", "LoRA/QLoRA", "Unsloth"],
      image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2070&auto=format&fit=crop"
    },
    {
      id: "weatherpro-ai",
      title: "WeatherPro AI - MLOps Pipeline",
      subtitle: "MLflow, Evidently AI, FastAPI, Docker, AWS",
      description: "Built weather-data ingestion and tracked forecasting experiments; integrated drift monitoring, retraining triggers, and containerized inference on AWS.",
      features: [
        "Real-time data ingestion using OpenWeatherMap API",
        "Machine Learning model: RandomForestRegressor",
        "Model tracking with MLflow",
        "Data Drift detection and retraining triggers using Evidently AI",
        "FastAPI-based dashboard for live predictions"
      ],
      deployment: [
        "Docker containerization",
        "AWS deployment & ECR image storage"
      ],
      techStack: ["Python", "Scikit-learn", "FastAPI", "MLflow", "Evidently AI", "Docker", "AWS"],
      image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?q=80&w=2070&auto=format&fit=crop"
    },
    {
      id: "rag-career-counseling",
      title: "RAG-Based Career Counseling System",
      subtitle: "Undergraduate Thesis",
      description: "Built semantic indexing, retrieval, query clarification, and grounded generation for personalized academic and career guidance.",
      features: [
        "Semantic indexing & ChromaDB retrieval",
        "Conversational query clarification",
        "Grounded LLM recommendations"
      ],
      techStack: ["Python", "LangChain", "ChromaDB", "Flask"],
      image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=2070&auto=format&fit=crop"
    },
    {
      id: "agentic-email-assistant",
      title: "Agentic Email Assistant",
      subtitle: "LangGraph + Docker",
      description: "Developed a LangGraph workflow for email classification, drafting, evaluation, revision, and human approval, with handling for API interruptions.",
      techStack: ["LangGraph", "Docker", "Python", "LLM"],
      image: "https://images.unsplash.com/photo-1596524430615-b46475ddff6e?q=80&w=2070&auto=format&fit=crop"
    },
    {
      id: "ai-medical-chatbot",
      title: "MedGPT (AI Medical Chatbot)",
      subtitle: "Biomedical NLP / Grounded Generation",
      description: "Created a biomedical-document retrieval assistant with terminology normalization, citations, and safety guardrails.",
      techStack: ["Sentence-Transformers", "LangChain", "ChromaDB", "FastAPI"],
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop"
    }
  ],

  experience: [
    {
      role: "AI Automation Engineer",
      company: "Evren AI",
      duration: "Oct 2026 - Present",
      highlights: [
        "Develop AI automation workflows and agent-based applications using Python, LLMs, and API integrations",
        "Design and iterate on prompt-driven workflows, tool integrations, and automation logic with attention to reliability and error handling",
        "Collaborate on testing, debugging, and improving AI-enabled workflows and application integrations"
      ]
    },
    {
      role: "Junior AI Engineer",
      company: "Metropolitan Warehouse & Delivery Corp., USA",
      duration: "Dec 2025 - Jun 2026",
      highlights: [
        "Built state-driven LangGraph agents for routing and dispatch with short- and long-term memory, reducing manual dispatch effort by ~40%",
        "Implemented durable checkpoints and human-in-the-loop recovery to resume interrupted multi-step workflows",
        "Improved SQL-agent schema mapping and prompt design for logistics datasets",
        "Deployed Dockerized AI services to AWS ECS/Fargate with S3, CloudWatch, and GitHub Actions CI/CD"
      ]
    },
    {
      role: "AI/ML Engineer Intern",
      company: "ITSOLERA Pvt Ltd",
      duration: "Jun 2025 - Aug 2025",
      highlights: [
        "Delivered five end-to-end ML projects with automated preprocessing, feature engineering, and evaluation workflows",
        "Built NLP and ensemble classifiers for social-media bot detection, improving precision by 32%",
        "Developed multimodal agricultural risk-scoring and computer-vision models for construction progress monitoring"
      ]
    },
    {
      role: "Undergraduate Researcher & ML Lab Assistant",
      company: "University of Azad Jammu & Kashmir (UAJK)",
      duration: "Sep 2024 - Jun 2025",
      highlights: [
        "Designed a RAG pipeline for career counseling with ChromaDB semantic retrieval and factual guardrails",
        "Mentored 60+ students in CNNs, NLP, and ML; automated model benchmarking and grading (~50% time reduction)"
      ]
    },
    {
      role: "AI/ML Engineer Intern",
      company: "Developers Hub Corporation",
      duration: "May 2024 - Jul 2024",
      highlights: [
        "Built ML pipelines for preprocessing, feature engineering, cross-validation, and reproducible metric tracking",
        "Prototyped NLP and deep-learning models using PyTorch and scikit-learn"
      ]
    }
  ],

  achievements: [
    "Reduced manual logistics dispatch effort by ~40% using stateful LangGraph agents",
    "Reduced VLM fine-tuning GPU memory usage by ~60% using 4-bit QLoRA quantization",
    "Improved social-media bot detection precision by 32% with NLP & ensemble models"
  ],

  socials: {
    linkedin: "https://www.linkedin.com/in/ahtisham-ijaz-768213342/",
    github: "https://github.com/AhtishamIjaz",
    email: "ahtishamijaz55@gmail.com"
  }
};
