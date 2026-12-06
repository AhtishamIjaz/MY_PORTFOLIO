import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExperienceItem } from '../types';
import { Briefcase, Calendar, ExternalLink, MapPin, Award, Eye, X, Download } from 'lucide-react';

const experiences: ExperienceItem[] = [
  {
    id: 1,
    role: "AI Automation Engineer",
    company: "Evren AI",
    period: "Oct 2026 - Present",
    workMode: "Full-time",
    description: [
      "Develop AI automation workflows and agent-based applications using Python, LLMs, and API integrations to support business processes.",
      "Design and iterate on prompt-driven workflows, tool integrations, and automation logic with attention to reliability, maintainability, and error handling.",
      "Collaborate on testing, debugging, and improving AI-enabled workflows and application integrations."
    ]
  },
  {
    id: 2,
    role: "Junior AI Engineer",
    company: "Metropolitan Warehouse & Delivery Corp., USA (MSPL)",
    companyUrl: "https://www.gomwd.com",
    period: "Dec 2025 - Jun 2026",
    workMode: "Onsite",
    certificateUrl: "assets/certificates/metropolitan_internship_certificate.jpg",
    certificateLabel: "View Experience Certificate",
    description: [
      "Built state-driven LangGraph agents for routing and dispatch with short- and long-term memory, reducing manual dispatch effort by approximately 40%.",
      "Implemented durable checkpoints and human-in-the-loop recovery to resume interrupted multi-step workflows.",
      "Improved SQL-agent schema mapping and prompt design for more reliable query generation over logistics datasets.",
      "Deployed Dockerized AI services to AWS ECS/Fargate with S3, CloudWatch, and GitHub Actions CI/CD."
    ]
  },
  {
    id: 3,
    role: "AI / ML Engineer Intern",
    company: "ITSOLERA Pvt Ltd",
    period: "Jun 2025 - Aug 2025",
    workMode: "Remote / Onsite",
    certificateUrl: "assets/certificates/itsolera_internship_certificate.jpg",
    certificateLabel: "View Internship Certificate",
    description: [
      "Delivered five end-to-end ML projects with automated preprocessing, feature engineering, and evaluation workflows.",
      "Built NLP and ensemble classifiers for social-media bot and fake-profile detection, improving detection precision by 32%.",
      "Developed multimodal agricultural risk-scoring and computer-vision models for construction progress monitoring."
    ]
  },
  {
    id: 4,
    role: "Undergraduate Researcher",
    company: "AI & Data Science Laboratory, UAJK",
    companyUrl: "https://uajk.edu.pk/",
    period: "Sep 2024 - Jun 2025",
    workMode: "Onsite",
    description: [
      "Designed a RAG pipeline for career counseling, integrating document ingestion, ChromaDB semantic retrieval, conversational clarification, and source-grounded recommendations.",
      "Explored query reformulation and factual guardrails to reduce unsupported guidance."
    ]
  },
  {
    id: 5,
    role: "Machine Learning Lab Assistant",
    company: "University of Azad Jammu & Kashmir (UAJK)",
    companyUrl: "https://uajk.edu.pk/",
    period: "Nov 2024 - May 2025",
    workMode: "Onsite",
    description: [
      "Mentored 60+ students in CNNs, RNNs, NLP, and machine learning; standardized hands-on ML/DL lab exercises.",
      "Automated model benchmarking, cross-validation, and grading scripts, reducing faculty evaluation time by approximately 50%."
    ]
  },
  {
    id: 6,
    role: "AI / ML Engineer Intern",
    company: "Developers Hub Corporation",
    companyUrl: "https://www.developershubcorp.com",
    period: "May 2024 - Jul 2024",
    workMode: "Remote",
    certificateUrl: "assets/certificates/developershub_internship_certificate.jpg",
    certificateLabel: "View Internship Letter",
    description: [
      "Built ML pipelines for preprocessing, feature engineering, cross-validation, and reproducible metric tracking.",
      "Prototyped NLP and deep-learning models using PyTorch and scikit-learn."
    ]
  }
];

const Experience: React.FC = () => {
  const [activeModal, setActiveModal] = useState<{ title: string; imageSrc: string } | null>(null);

  return (
    <section id="experience" className="py-16 md:py-24 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-3 text-slate-900">
            Experience & <span className="text-accent">Internships</span>
          </h2>
          <p className="text-slate-600 max-w-xl mx-auto text-sm sm:text-base">
            Hands-on professional experience building autonomous AI systems, logistics automation, and machine learning pipelines.
          </p>
        </div>

        <div className="relative border-l-2 border-slate-200 ml-4 md:ml-0 space-y-12">
          {experiences.map((exp, index) => {
            const certFullUrl = exp.certificateUrl
              ? `${import.meta.env.BASE_URL}${exp.certificateUrl.startsWith('/') ? exp.certificateUrl.slice(1) : exp.certificateUrl}`
              : null;

            return (
              <motion.div 
                key={exp.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative pl-8 md:pl-12"
              >
                {/* Timeline dot */}
                <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-primary border-4 border-white shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                
                <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-2">
                    <div>
                      <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-800 flex items-center gap-2">
                        {exp.role}
                      </h3>
                      <div className="flex items-center gap-2 text-primary font-semibold mt-1 text-sm sm:text-base">
                        <Briefcase className="w-4 h-4 flex-shrink-0" />
                        {exp.companyUrl ? (
                          <a 
                            href={exp.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:underline hover:text-accent transition-colors flex items-center gap-1 group"
                          >
                            <span>{exp.company}</span>
                            <ExternalLink className="w-3.5 h-3.5 opacity-70 group-hover:opacity-100 transition-opacity" />
                          </a>
                        ) : (
                          <span>{exp.company}</span>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-2">
                      {/* Date Pill */}
                      <div className="flex items-center gap-1.5 text-slate-600 text-xs sm:text-sm font-mono bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
                        <Calendar className="w-3.5 h-3.5 text-slate-500" />
                        {exp.period}
                      </div>
                      
                      {/* Work Mode Pill */}
                      {exp.workMode && (
                        <div className={`flex items-center gap-1.5 text-xs sm:text-sm font-mono px-3 py-1 rounded-full border ${
                          exp.workMode.toLowerCase().includes('remote') || exp.workMode.toLowerCase().includes('hybrid')
                            ? 'bg-blue-50 text-blue-600 border-blue-200' 
                            : 'bg-emerald-50 text-emerald-600 border-emerald-200'
                        }`}>
                          <MapPin className="w-3.5 h-3.5" />
                          {exp.workMode}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <ul className="space-y-2 mb-4">
                    {exp.description.map((item, i) => (
                      <li key={i} className="text-slate-600 text-xs sm:text-sm leading-relaxed flex items-start gap-2">
                        <span className="text-accent mt-1 min-w-[5px]">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Certificate button for internship */}
                  {certFullUrl && (
                    <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2 sm:gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveModal({
                          title: `${exp.company} - ${exp.certificateLabel || 'Certificate'}`,
                          imageSrc: certFullUrl
                        })}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-primary/10 hover:bg-primary text-primary hover:text-white font-semibold text-xs sm:text-sm transition-all duration-200 border border-primary/20 cursor-pointer shadow-sm group/btn"
                      >
                        <Award className="w-4 h-4 text-accent group-hover/btn:text-white transition-colors" />
                        <span>{exp.certificateLabel || 'View Certificate'}</span>
                        <Eye className="w-3.5 h-3.5 opacity-70 group-hover/btn:opacity-100 transition-opacity" />
                      </button>

                      <a
                        href={certFullUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-medium transition-colors border border-slate-200"
                      >
                        <span>Open Full</span>
                        <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                      </a>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Responsive Certificate Preview Modal */}
      <AnimatePresence>
        {activeModal && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-sm"
            onClick={() => setActiveModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl border border-slate-200"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-slate-200 bg-slate-50">
                <div className="flex items-center gap-2 overflow-hidden">
                  <Award className="w-5 h-5 text-primary flex-shrink-0" />
                  <h3 className="font-bold text-slate-800 text-xs sm:text-sm truncate">
                    {activeModal.title}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={activeModal.imageSrc}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 text-slate-500 hover:text-primary hover:bg-white rounded-lg transition-colors"
                    title="Open full size"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <a
                    href={activeModal.imageSrc}
                    download
                    className="p-1.5 text-slate-500 hover:text-primary hover:bg-white rounded-lg transition-colors"
                    title="Download"
                  >
                    <Download className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-white rounded-lg transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Modal Image Body */}
              <div className="p-3 sm:p-4 overflow-y-auto flex items-center justify-center bg-slate-100/50">
                <img 
                  src={activeModal.imageSrc} 
                  alt={activeModal.title}
                  className="max-h-[70vh] w-auto max-w-full rounded-lg object-contain shadow-sm border border-slate-200"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Experience;