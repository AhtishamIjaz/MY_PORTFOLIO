import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Calendar, FileText, Download, ExternalLink } from 'lucide-react';

const Education: React.FC = () => {
  return (
    <section id="education" className="py-16 md:py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-12 md:mb-16 text-center text-slate-900">
          Academic <span className="text-primary">Background</span>
        </h2>

        <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.5 }}
              className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-lg hover:border-primary/30 transition-all duration-300 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
                <GraduationCap className="w-24 h-24 md:w-32 md:h-32 text-primary transform rotate-12" />
              </div>
              
              <div className="relative z-10 flex flex-col md:flex-row md:items-start gap-6">
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
                  <GraduationCap className="w-7 h-7 md:w-8 md:h-8" />
                </div>
                
                <div className="flex-grow">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-2">
                    <h3 className="text-xl md:text-2xl font-bold text-slate-800">BS Computer Science</h3>
                  </div>
                  
                  <h4 className="text-base md:text-lg text-secondary font-medium mb-4">
                    <a 
                      href="https://uajk.edu.pk/" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="hover:underline hover:text-primary transition-colors"
                    >
                      University of Azad Jammu and Kashmir (UAJK), Muzaffarabad
                    </a>
                  </h4>
                  
                  <div className="flex flex-wrap gap-3 md:gap-4 mb-6">
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs sm:text-sm font-medium text-slate-700">
                      <Calendar className="w-3 h-3 sm:w-4 sm:h-4 text-slate-500" />
                      <span>Oct 2021 - Jun 2025</span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-accent/5 border border-accent/20 text-xs sm:text-sm font-medium text-slate-700">
                      <Award className="w-3 h-3 sm:w-4 sm:h-4 text-accent" />
                      <span>CGPA: 3.23 / 4.00</span>
                    </div>
                  </div>
                  
                  <p className="text-slate-600 leading-relaxed text-sm sm:text-base mb-4">
                    Completed a comprehensive Bachelor of Science degree in Computer Science. The curriculum covered Artificial Intelligence, Digital Image Processing, Data Structures & Algorithms, Database Management Systems, Software Engineering, and Operating Systems.
                  </p>

                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 text-xs sm:text-sm text-slate-600 space-y-1.5">
                    <div>
                      <span className="font-semibold text-slate-800">Undergraduate Thesis:</span>{" "}
                      RAG-Based LLM Career-Counseling Recommendation System with Conversational Interface{" "}
                      <span className="text-slate-500">(Supervisor: Dr. Syed Zaki Hassan Kazmi)</span>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-800">Research Interests:</span>{" "}
                      Trustworthy Generative AI & Grounded Retrieval, Multi-Agent Coordination, LoRA/QLoRA Fine-Tuning, Multimodal Vision-Language Models, and Reproducible MLOps.
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center gap-3">
                    <a
                      href={`${import.meta.env.BASE_URL}assets/dmc.pdf`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary/10 hover:bg-primary text-primary hover:text-white font-semibold text-xs sm:text-sm transition-all duration-200 border border-primary/20 shadow-sm group/btn"
                    >
                      <FileText className="w-4 h-4" />
                      <span>View Official DMC / Transcript</span>
                      <ExternalLink className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                    </a>
                    <a
                      href={`${import.meta.env.BASE_URL}assets/dmc.pdf`}
                      download="Ahtisham_Ijaz_DMC_Transcript.pdf"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-xs sm:text-sm transition-all duration-200 border border-slate-200"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download DMC</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Education;