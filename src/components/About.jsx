import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import './About.css';

const About = () => {
    const { education, achievements, extraCurricular } = resumeData;

    return (
        <section id="about" className="section about">
            <div className="container">
                <h2 className="section-title">About Me</h2>

                <div className="about-grid">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="education-column"
                    >
                        <h3 className="column-title"><GraduationCap className="icon" /> Education</h3>
                        <div className="timeline">
                            {education.map((edu, index) => (
                                <div key={index} className="timeline-item">
                                    <div className="timeline-dot"></div>
                                    <div className="timeline-content card">
                                        <h4>{edu.degree}</h4>
                                        <h5>{edu.institution}</h5>
                                        <span className="year">{edu.year}</span>
                                        <p className="grade">{edu.grade}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="achievements-column"
                    >
                        <h3 className="column-title"><Award className="icon" /> Achievements</h3>
                        <div className="achievements-list">
                            {achievements.map((achievement, index) => (
                                <div key={index} className="achievement-card card">
                                    <p>{achievement}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="extra-curricular"
                >
                    <h3 className="column-title" style={{ justifyContent: 'center', marginTop: '3rem' }}>
                        Extra Curricular Activities
                    </h3>
                    <div className="extra-grid">
                        {extraCurricular.map((item, index) => (
                            <div key={index} className="extra-card card">
                                <p>{item}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
