import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import './Experience.css';

const Experience = () => {
    const { experience } = resumeData;

    return (
        <section id="experience" className="section experience">
            <div className="container">
                <h2 className="section-title">Work Experience</h2>

                <div className="experience-list">
                    {experience.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="experience-card card"
                        >
                            <div className="exp-header">
                                <div className="exp-role-company">
                                    <h3>{exp.role}</h3>
                                    <h4>{exp.company}</h4>
                                </div>
                                <span className="exp-duration">{exp.duration}</span>
                            </div>

                            <ul className="exp-description">
                                {exp.description.map((item, i) => (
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

export default Experience;
