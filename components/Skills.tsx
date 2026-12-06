import React from 'react';
import { motion } from 'framer-motion';
import { Skill } from '../types';
import { 
  Database, Layout, Brain, Cpu, Layers, Terminal, 
  Code2, FileCode, Coffee, Github, Laptop, FileJson, 
  BarChart, PieChart, TableProperties, Bot, Sparkles, 
  MessageSquareText, Link, Workflow, FileText, Search,
  Users, Server, Activity, MessageSquare, HardDrive, UserCheck,
  Globe, Cloud, Settings, Boxes, ShieldCheck, Monitor
} from 'lucide-react';

const PythonIcon = () => <span className="font-mono font-bold text-yellow-500">PY</span>;
const TFIcon = () => <span className="font-mono font-bold text-orange-500">TF</span>;
const TSIcon = () => <span className="font-mono font-bold text-blue-500">TS</span>;

const skills: Skill[] = [
  // AI Agents & Automation
  { name: 'LangGraph & Multi-Agent Systems', level: 95, category: 'AI Agents & Automation', icon: <Workflow className="text-blue-600" /> },
  { name: 'LangChain & RAG Systems', level: 95, category: 'AI Agents & Automation', icon: <Link className="text-orange-500" /> },
  { name: 'MCP & A2A Protocol Integrations', level: 92, category: 'AI Agents & Automation', icon: <Bot className="text-violet-600" /> },
  { name: 'CrewAI & n8n Automation', level: 90, category: 'AI Agents & Automation', icon: <Users className="text-indigo-500" /> },
  { name: 'Tool Calling & Prompt Engineering', level: 95, category: 'AI Agents & Automation', icon: <MessageSquareText className="text-amber-500" /> },

  // Machine Learning & DL
  { name: 'PyTorch & TensorFlow', level: 90, category: 'Machine Learning & DL', icon: <TFIcon /> },
  { name: 'Hugging Face Transformers', level: 90, category: 'Machine Learning & DL', icon: <Sparkles className="text-purple-500" /> },
  { name: 'LoRA / QLoRA & Unsloth (PEFT)', level: 88, category: 'Machine Learning & DL', icon: <Cpu className="text-pink-500" /> },
  { name: 'Scikit-learn, CNNs, RNNs & LSTM', level: 92, category: 'Machine Learning & DL', icon: <Brain className="text-emerald-600" /> },
  { name: 'YOLO & Computer Vision', level: 86, category: 'Machine Learning & DL', icon: <Monitor className="text-cyan-600" /> },

  // Cloud & MLOps
  { name: 'AWS (EC2, ECS/Fargate, ECR, S3)', level: 88, category: 'Cloud & MLOps', icon: <Cloud className="text-orange-500" /> },
  { name: 'Docker & Containerization', level: 92, category: 'Cloud & MLOps', icon: <Boxes className="text-blue-500" /> },
  { name: 'CI/CD (GitHub Actions) & CloudWatch', level: 88, category: 'Cloud & MLOps', icon: <Settings className="text-slate-600" /> },
  { name: 'MLflow & DVC', level: 86, category: 'Cloud & MLOps', icon: <Activity className="text-pink-600" /> },
  { name: 'Evidently AI (Drift Monitoring)', level: 85, category: 'Cloud & MLOps', icon: <ShieldCheck className="text-emerald-500" /> },

  // APIs, Serving & Apps
  { name: 'FastAPI, Flask & REST APIs', level: 94, category: 'APIs, Serving & Apps', icon: <Server className="text-emerald-500" /> },
  { name: 'vLLM & Ollama (Model Serving)', level: 86, category: 'APIs, Serving & Apps', icon: <Cpu className="text-indigo-500" /> },
  { name: 'Streamlit & AI Interfaces', level: 90, category: 'APIs, Serving & Apps', icon: <Layout className="text-red-500" /> },
  { name: 'Semantic & Hybrid Search', level: 92, category: 'APIs, Serving & Apps', icon: <Search className="text-cyan-600" /> },

  // Databases & Vector Stores
  { name: 'PostgreSQL & MySQL', level: 88, category: 'Databases & Vector Stores', icon: <Database className="text-slate-600" /> },
  { name: 'Pinecone & ChromaDB', level: 92, category: 'Databases & Vector Stores', icon: <Layers className="text-violet-500" /> },
  { name: 'Weaviate & FAISS', level: 88, category: 'Databases & Vector Stores', icon: <HardDrive className="text-blue-600" /> },
  { name: 'Redis (State & Caching)', level: 85, category: 'Databases & Vector Stores', icon: <TableProperties className="text-red-500" /> },

  // Programming Languages
  { name: 'Python (Expert)', level: 98, category: 'Programming Languages', icon: <PythonIcon /> },
  { name: 'SQL', level: 90, category: 'Programming Languages', icon: <Database className="text-amber-600" /> },
  { name: 'TypeScript & JavaScript', level: 86, category: 'Programming Languages', icon: <TSIcon /> },
  { name: 'C++ & Bash Scripting', level: 85, category: 'Programming Languages', icon: <Terminal className="text-slate-700" /> },
];


const Skills: React.FC = () => {
    const categories = [
      'AI Agents & Automation',
      'Machine Learning & DL',
      'Cloud & MLOps',
      'APIs, Serving & Apps',
      'Databases & Vector Stores',
      'Programming Languages'
    ] as const;

  return (
    <section id="skills" className="py-16 md:py-24 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-4 text-slate-900">Technical <span className="text-primary">Expertise</span></h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
            A robust set of skills spanning advanced Agentic AI, Generative AI, Data Science, and Full Stack Development.
          </p>
        </div>

        {/* Mobile: Horizontal Scroll with Snap | Desktop: Grid */}
        <div className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-4 gap-4 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-8 md:overflow-visible md:pb-0 -mx-4 px-4 md:mx-auto md:px-0">
          {categories.map((category, catIdx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIdx * 0.1 }}
              className="flex-shrink-0 w-[85%] sm:w-[380px] md:w-auto snap-center bg-white p-5 md:p-6 rounded-2xl border border-slate-100 shadow-lg hover:border-primary/30 transition-all duration-300 hover:shadow-xl h-full"

            >
              <h3 className="text-lg md:text-xl font-bold mb-6 text-slate-800 border-b border-slate-100 pb-2 flex items-center gap-2">
                {category}
              </h3>
              <div className="space-y-4 md:space-y-5">
                {skills.filter(s => s.category === category).map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-1.5">
                      <div className="flex items-center gap-2.5">
                         <div className="w-5 h-5 md:w-6 md:h-6 flex items-center justify-center">
                           {skill.icon}
                         </div>
                         <span className="font-medium text-slate-700 text-sm">{skill.name}</span>
                      </div>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                                                className={`h-full rounded-full ${
                          category === 'AI Agents & Automation' ? 'bg-gradient-to-r from-primary to-accent' :
                          category === 'Machine Learning & DL' ? 'bg-gradient-to-r from-purple-500 to-pink-500' :
                          category === 'Cloud & MLOps' ? 'bg-gradient-to-r from-orange-400 to-rose-500' :
                          category === 'APIs, Serving & Apps' ? 'bg-gradient-to-r from-emerald-400 to-teal-500' :
                          category === 'Databases & Vector Stores' ? 'bg-gradient-to-r from-indigo-500 to-violet-500' :
                          'bg-gradient-to-r from-sky-400 to-blue-500'
                        }`}

                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;