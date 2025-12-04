import React from 'react';
import { motion } from 'framer-motion';
import { Download, Github, Linkedin, Mail } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import './Hero.css';

const Hero = () => {
    const { name, title, links, email } = resumeData.personalInfo;

    return (
        <section id="hero" className="hero">
            <div className="container hero-container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="hero-content"
                >
                    <span className="greeting">Hello, I'm</span>
                    <h1 className="name">{name}</h1>
                    <h2 className="title">{title}</h2>
                    <p className="description">
                        Passionate about solving complex problems through code.
                        Expert in C++, Machine Learning, and Full Stack Development.
                    </p>

                    <div className="hero-actions">
                        <a href="/resume.pdf" download className="btn primary">
                            <Download size={20} />
                            Resume
                        </a>
                        <a href="#contact" className="btn secondary">
                            Contact Me
                        </a>
                    </div>

                    <div className="social-links">
                        <a href={links.github} target="_blank" rel="noopener noreferrer"><Github /></a>
                        <a href={links.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin /></a>
                        <a href={`mailto:${email}`}><Mail /></a>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="hero-image"
                >
                    <div className="img-placeholder">
                        {/* Placeholder for profile image if available, else initials */}
                        <span>{name.split(' ').map(n => n[0]).join('')}</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
