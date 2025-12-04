import React from 'react';
import { motion } from 'framer-motion';
import { Code, ExternalLink } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import './Projects.css';

const Projects = () => {
    const { projects } = resumeData;

    return (
        <section id="projects" className="section projects">
            <div className="container">
                <h2 className="section-title">Projects</h2>

                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="project-card card"
                        >
                            <div className="project-header">
                                <Code className="project-icon" size={32} />
                                <div className="project-meta">
                                    <h3>{project.title}</h3>
                                    <span className="project-tech">{project.tech}</span>
                                </div>
                            </div>

                            <ul className="project-description">
                                {project.description.map((item, i) => (
                                    <li key={i}>{item}</li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
