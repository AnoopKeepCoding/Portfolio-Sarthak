import React from 'react';
import { motion } from 'framer-motion';
import { resumeData } from '../data/resumeData';
import './Skills.css';

const Skills = () => {
    const { skills } = resumeData;

    const categories = [
        { key: 'languages', label: 'Languages' },
        { key: 'ml', label: 'Machine Learning & Data' },
        { key: 'tools', label: 'Tools & Development' },
        { key: 'core', label: 'Core Concepts' }
    ];

    return (
        <section id="skills" className="section skills">
            <div className="container">
                <h2 className="section-title">Technical Skills</h2>

                <div className="skills-grid">
                    {categories.map((category, index) => (
                        <motion.div
                            key={category.key}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="skill-category card"
                        >
                            <h3>{category.label}</h3>
                            <div className="skill-tags">
                                {skills[category.key].map((skill, i) => (
                                    <span key={i} className="skill-tag">{skill}</span>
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
