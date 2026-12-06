import { ProjectDetails } from '../types';

export const projectDetailsData: Record<string, ProjectDetails> = {
  "weatherpro-ai": {
    id: "weatherpro-ai",
    tagline: "Industrial-grade MLOps system for real-time weather forecasting and drift monitoring.",
    overview: [
      "WeatherPro AI is an end-to-end MLOps pipeline designed to automate weather prediction. In production environments, machine learning models face performance degradation due to changes in real-world data patterns (data drift).",
      "This system integrates data ingestion, model training, tracking, containerization, deployment, and monitoring into a cohesive lifecycle, ensuring forecasting accuracy remains high over time."
    ],
    howItWorks: [
      "Ingests live weather metrics from the OpenWeatherMap API at scheduled intervals.",
      "Processes and formats the data to fit a RandomForestRegressor model.",
      "Tracks metrics, parameters, and model artifacts using MLflow.",
      "Utilizes Evidently AI to automatically compare incoming inference data against training baselines, flagging drift.",
      "Serves the model through a FastAPI dashboard deployed on AWS using Docker."
    ],
    techStack: [
      { name: "FastAPI", reason: "Serves predictions and status monitoring through a fast, asynchronous Python web API." },
      { name: "MLflow", reason: "Tracks training runs, model versions, and logs performance metrics during experiments." },
      { name: "Evidently AI", reason: "Monitors data drift and model quality in production, providing automated alerts." },
      { name: "Docker & AWS ECR", reason: "Containers make the deployment reproducible and scalable across AWS EC2." }
    ],
    features: [
      { title: "Real-Time Data Pipeline", description: "Automated ingestion of live weather parameters for continuous training and inference." },
      { title: "Automated Drift Detection", description: "Evidently AI analyzes changes in feature distributions to trigger retraining when needed." },
      { title: "Production Monitoring", description: "A dashboard displaying prediction metrics, pipeline status, and model health." }
    ],
    challenges: [
      {
        problem: "Model accuracy decreasing during season changes due to feature distribution shifts.",
        solution: "Configured Evidently AI data drift reports that automatically trigger a retraining pipeline on AWS when feature drift exceeds a set threshold."
      }
    ]
  },
  "rag-career-counseling": {
    id: "rag-career-counseling",
    tagline: "RAG-driven chatbot for interactive, market-aligned career recommendations.",
    overview: [
      "The RAG Career Counseling System was built to assist students in finding optimal career paths by matching their skills, academic backgrounds, and personal interests with modern industry job requirements.",
      "Using Retrieval-Augmented Generation (RAG), the bot retrieves up-to-date occupational criteria, educational resources, and job trends, generating personalized advice that goes beyond simple keyword matching."
    ],
    howItWorks: [
      "User interacts with a clean web interface to submit their academic profile and career questions.",
      "The backend embeds the queries and searches a Vector Database for relevant educational/career guidelines.",
      "The retrieved documents are combined with the user query to build a grounded prompt.",
      "An LLM generates an empathetic, highly structured response detailing paths, skills to learn, and next steps."
    ],
    techStack: [
      { name: "Python & Flask", reason: "A lightweight, flexible backend framework to handle chatbot state and API routing." },
      { name: "Vector Database", reason: "Stores embeddings of occupational data, allowing semantically relevant document retrieval." },
      { name: "LangChain", reason: "Orchestrates the retrieval chain and models, simplifying prompt construction and response parsing." }
    ],
    features: [
      { title: "Empathetic Advising", description: "The chatbot uses professional advising frameworks to guide and encourage students." },
      { title: "No-Hallucination Guardrails", description: "By grounding the LLM in vector-stored occupational data, career advice remains realistic and accurate." },
      { title: "Custom Embeddings", description: "Optimized semantic search query expansion to capture implicit student interests." }
    ],
    challenges: [
      {
        problem: "Vague user inputs (e.g., 'I like tech') resulting in generic, unhelpful career recommendations.",
        solution: "Implemented an interactive prompting loop where the AI asks 2-3 clarifying questions to refine interests before producing a final recommendation report."
      }
    ]
  },
  "agentic-email-assistant": {
    id: "agentic-email-assistant",
    tagline: "Autonomous Agent Orchestration for email processing and auto-response generation.",
    overview: [
      "Managing high-volume inboxes can be overwhelming. The Agentic Email Assistant is an autonomous, state-driven workflow that parses, prioritizes, categorizes, and drafts responses to emails.",
      "Built with a focus on reliability, the system features a multi-agent structure where distinct specialized nodes cooperate to ensure email processing is precise and safe."
    ],
    howItWorks: [
      "A cron trigger fetches new unread emails from the inbox.",
      "The LangGraph workspace initiates a graph flow starting with a Categorization Node.",
      "Based on email content, the router sends the email to specific drafter nodes (Support, Sales, Spam, or Urgent).",
      "An evaluation agent checks the draft against business guidelines, refining it if needed before submitting for final human approval."
    ],
    techStack: [
      { name: "LangGraph", reason: "Essential for managing stateful, cyclic agent workflows and enabling human-in-the-loop validation." },
      { name: "Docker", reason: "Ensures the assistant can be run locally or deployed inside a isolated, secure containerized environment." },
      { name: "Python", reason: "Provides access to extensive libraries for email parsing, database logging, and AI orchestrations." }
    ],
    features: [
      { title: "Multi-Agent Collaboration", description: "Distinct agents for categorization, drafting, and quality checking to ensure optimal output." },
      { title: "Human-in-the-Loop", description: "Allows critical emails or drafts to be paused and edited by a human operator before sending." },
      { title: "Self-Correction Graph", description: "If the evaluator agent flags a tone mismatch, the compiler loops back to redraft." }
    ],
    challenges: [
      {
        problem: "Asynchronous API rate limits causing draft generation steps to fail under sudden heavy email loads.",
        solution: "Designed a persistent message queue in the LangGraph memory saver to serialize request execution and gracefully retry after limits clear."
      }
    ]
  },
  "persistent-interviewer": {
    id: "persistent-interviewer",
    tagline: "AWS-deployed AI roleplay interviewer with state preservation across sessions.",
    overview: [
      "The Persistent Roleplay Interviewer provides a realistic simulator for job candidates. Instead of single-turn static question-answer setups, this interviewer behaves like a human.",
      "It adapts its questioning based on the candidate's previous responses and keeps a continuous session state, allowing users to pause and resume their interview seamlessly."
    ],
    howItWorks: [
      "The React frontend establishes a secure connection to the AWS-hosted API gateway.",
      "The user selects an interview track (e.g., MLOps, frontend, or behavioral).",
      "The AI interviewer agent generates questions, analyzing user audio/text transcripts in real-time.",
      "Using LangGraph checkpointers, state is stored in a database, allowing users to return to their exact question number later."
    ],
    techStack: [
      { name: "AWS Cloud", reason: "Hosts the application securely, leveraging auto-scaling to handle multiple concurrent simulation instances." },
      { name: "State Persistence", reason: "Keeps history of conversation context and previous grades intact using DynamoDB backend storage." },
      { name: "React & Framer Motion", reason: "Creates a highly interactive, animated, and professional interface to simulate a high-pressure interview room." }
    ],
    features: [
      { title: "Long-Term Memory", description: "Resumes conversation context, topics discussed, and feedback comments between disconnects." },
      { title: "Dynamic Difficulty Scale", description: "Adjusts technical depth of questions dynamically based on the performance of initial answers." },
      { title: "Comprehensive Grading", description: "Generates a final scorecard outlining strengths, weaknesses, and a suggested development plan." }
    ],
    challenges: [
      {
        problem: "High cost and latency when querying LLMs for both next question generation and grading feedback in the same turn.",
        solution: "Separated grading into an asynchronous background worker task, returning immediate interview questions to the user while queuing feedback compilation."
      }
    ]
  },
  "ai-medical-chatbot": {
    id: "ai-medical-chatbot",
    tagline: "Medical knowledge chatbot grounded in curated clinical literature using advanced RAG.",
    overview: [
      "AI Medical Chatbot is an assistant built to provide general health query responses. In health applications, grounding is critical to prevent dangerous medical hallucinations.",
      "This system retrieves documentation exclusively from verified medical databases, applying strict guardrails to refuse diagnosis while offering educational information and local clinical contacts."
    ],
    howItWorks: [
      "Receives a health-related query from the user.",
      "Retrieves corresponding clinical sheets and symptom checklists using semantic vector matching.",
      "Uses guardrail systems to filter out requests for actual prescription or diagnostic decisions.",
      "Synthesizes a response summarizing verified clinical literature and displays medical safety disclaimers."
    ],
    techStack: [
      { name: "Retrieval-Augmented Generation", reason: "Restricts model responses to factual content derived only from standard clinical documents." },
      { name: "Vector Database", reason: "Performs low-latency search on thousands of medical books, sheets, and advisory guidelines." },
      { name: "Python FastAPI", reason: "Asynchronous backend capable of streaming text responses to the user for minimal waiting latency." }
    ],
    features: [
      { title: "Safe Advisory Guardrails", description: "Strict boundaries that refuse requests to prescribe medicine or formulate formal diagnoses." },
      { title: "Source Citations", description: "Links responses to the exact medical documents and databases retrieved for reference." },
      { title: "Emergency Redirects", description: "Detects crisis keywords (e.g., chest pain) and immediately displays local emergency helpline numbers." }
    ],
    challenges: [
      {
        problem: "Users framing complex queries containing slang or vague symptom descriptions that bypass standard keyword indices.",
        solution: "Integrated a query re-writing layer that standardizes medical terminology in the search query before fetching vector documentation."
      }
    ]
  },
  "secureorder-pro": {
    id: "secureorder-pro",
    tagline: "Model Context Protocol (MCP) server and multi-agent ecosystem with granular access boundaries.",
    overview: [
      "SecureOrder is an enterprise-oriented MCP server and agent ecosystem designed to safely connect AI agents to order-management, product catalog, and customer service workflows.",
      "It enforces strict permission boundaries per agent role and supports structured agent-to-agent (A2A) coordination and reliable tool execution backed by PostgreSQL."
    ],
    howItWorks: [
      "Exposes typed order-management, catalog, and customer tools over a FastAPI-powered MCP server.",
      "Validates agent identity and granular role-based tool permissions before every tool call.",
      "Persists transactional state and audit trails in PostgreSQL inside containerized Docker services.",
      "Enables multi-agent A2A handoffs between intake, verification, and fulfillment agents."
    ],
    techStack: [
      { name: "MCP & Python", reason: "Provides standardized tool discovery and invocation across heterogeneous LLM agents." },
      { name: "FastAPI", reason: "High-performance asynchronous API layer for low-latency tool execution." },
      { name: "PostgreSQL", reason: "ACID-compliant persistence for orders, permissions, and agent execution logs." },
      { name: "Docker", reason: "Isolated, reproducible deployment across development and production environments." }
    ],
    features: [
      { title: "Granular Access Boundaries", description: "Least-privilege tool permissions prevent unauthorized reads or mutations by autonomous agents." },
      { title: "A2A Coordination", description: "Structured multi-agent delegation across catalog lookup, customer support, and order processing." },
      { title: "Auditable Tool Execution", description: "Full parameter and outcome logging for every MCP tool invocation." }
    ],
    challenges: [
      {
        problem: "Preventing autonomous agents from invoking destructive order mutations without explicit policy validation.",
        solution: "Implemented schema-enforced MCP tool guards with role-scoped capability tokens and deterministic validation checks."
      }
    ]
  },
  "llm-fine-tuning-pipeline": {
    id: "llm-fine-tuning-pipeline",
    tagline: "4-bit QLoRA fine-tuning of Qwen2-VL 2B and Gemma 2B on a single NVIDIA T4 with ~60% lower VRAM usage.",
    overview: [
      "Fine-tuning multimodal vision-language models typically demands high-memory enterprise GPUs. This project builds an accessible, memory-efficient PEFT pipeline capable of running on a single NVIDIA T4.",
      "It applies LoRA/QLoRA and 4-bit quantization to Qwen2-VL 2B and Gemma 2B, including a specialized image-to-LaTeX extraction workflow for scientific and mathematical notation."
    ],
    howItWorks: [
      "Loads base Qwen2-VL 2B / Gemma 2B weights in 4-bit NF4 quantized format using Unsloth and PyTorch.",
      "Attaches low-rank LoRA adapters to attention and projection layers for parameter-efficient training.",
      "Trains on paired mathematical/scientific image-to-LaTeX datasets with gradient checkpointing.",
      "Evaluates exact-match and structural rendering accuracy before exporting merged or adapter weights."
    ],
    techStack: [
      { name: "PyTorch & Unsloth", reason: "Accelerates QLoRA training and optimizes CUDA memory kernels on constrained T4 GPUs." },
      { name: "Qwen2-VL 2B & Gemma 2B", reason: "Compact, high-performing open-weight vision-language and text models suitable for edge and cloud serving." },
      { name: "LoRA / QLoRA", reason: "Reduces GPU memory footprint by ~60% while preserving fine-tuning quality." }
    ],
    features: [
      { title: "4-Bit Quantized PEFT", description: "Trains multimodal 2B models comfortably within a single 16GB NVIDIA T4 GPU." },
      { title: "Image-to-LaTeX Workflow", description: "Converts handwritten and printed equations from images into clean LaTeX markup." },
      { title: "Reproducible Evaluation", description: "Tracks loss curves, token accuracy, and inference latency across adapter checkpoints." }
    ],
    challenges: [
      {
        problem: "Out-of-memory errors during multimodal vision-token sequence batches on 16GB T4 hardware.",
        solution: "Combined 4-bit NF4 quantization, gradient accumulation, and Unsloth kernel optimizations to cut VRAM usage by ~60%."
      }
    ]
  },
  "applied-cv-yolo-mlops": {
    id: "applied-cv-yolo-mlops",
    tagline: "Computer vision auditing, social bot detection (+32% precision), and YOLO MLOps workflows.",
    overview: [
      "A collection of production-oriented computer vision and applied NLP pipelines spanning YOLO object detection, CNN-based construction progress monitoring, and ensemble social-media bot detection.",
      "Each pipeline emphasizes automated preprocessing, feature engineering, cross-validation, and reproducible metric tracking."
    ],
    howItWorks: [
      "Ingests labeled visual or social-graph datasets with automated preprocessing and DVC tracking.",
      "Trains YOLO / CNN visual models for site progress auditing and object detection.",
      "Combines NLP text representations with behavioral ensemble classifiers to flag automated social bot accounts.",
      "Logs precision, recall, F1, and mAP metrics for reproducible model promotion."
    ],
    techStack: [
      { name: "YOLO & CNNs", reason: "Real-time object detection and visual feature extraction for construction monitoring." },
      { name: "NLP & Ensembles", reason: "Combines linguistic signals and metadata features to boost bot-detection precision by 32%." },
      { name: "DVC & Python", reason: "Ensures dataset snapshots and preprocessing steps stay reproducible across experiments." }
    ],
    features: [
      { title: "Social Bot Detection (+32% Precision)", description: "Hybrid NLP and ensemble classification pipeline identifying coordinated fake profiles." },
      { title: "Construction Progress Auditing", description: "CNN-based visual assessment tracking structural milestones from site imagery." },
      { title: "YOLO Detection MLOps", description: "Versioned training, validation, and inference pipeline with automated evaluation metrics." }
    ]
  },
  "kidney-disease-classification-pipeline": {
    id: "kidney-disease-classification-pipeline",
    tagline: "Reproducible medical imaging CNN workflow powered by DVC and MLflow experiment tracking.",
    overview: [
      "An end-to-end deep learning MLOps pipeline built to classify kidney disease from CT scan imagery with full data lineage and experiment reproducibility.",
      "Designed following modular software engineering practices with DVC pipeline stages and MLflow artifact logging."
    ],
    howItWorks: [
      "Data ingestion and validation stages tracked via DVC.",
      "Transfers and fine-tunes a CNN architecture on medical scan datasets.",
      "Logs hyperparameters, confusion matrices, and model checkpoints to MLflow.",
      "Exposes a clean prediction endpoint for clinical decision-support evaluation."
    ],
    techStack: [
      { name: "TensorFlow / CNN", reason: "Extracts spatial diagnostic features from renal imaging scans." },
      { name: "DVC", reason: "Tracks large medical image datasets and multi-stage pipeline dependencies." },
      { name: "MLflow", reason: "Provides centralized experiment tracking and model registry versioning." }
    ],
    features: [
      { title: "Data Version Control", description: "Every dataset update and training run is deterministically reproducible via DVC." },
      { title: "Experiment Registry", description: "Compares CNN architectures, learning rates, and validation metrics in MLflow." }
    ]
  }
};
