import React from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Code } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import './Contact.css';

const Contact = () => {
    const { email, phone, location, links } = resumeData.personalInfo;

    return (
        <section id="contact" className="section contact">
            <div className="container">
                <h2 className="section-title">Get In Touch</h2>

                <div className="contact-content">
                    <div className="contact-info card">
                        <div className="contact-item">
                            <Mail className="contact-icon" />
                            <a href={`mailto:${email}`}>{email}</a>
                        </div>
                        <div className="contact-item">
                            <Phone className="contact-icon" />
                            <span>{phone}</span>
                        </div>
                        <div className="contact-item">
                            <MapPin className="contact-icon" />
                            <span>{location}</span>
                        </div>
                    </div>

                    <div className="footer-socials">
                        <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                            <Github size={24} />
                        </a>
                        <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                            <Linkedin size={24} />
                        </a>
                        <a href={links.codeforces} target="_blank" rel="noopener noreferrer" aria-label="Codeforces">
                            <Code size={24} />
                        </a>
                    </div>

                    <footer className="footer">
                        <p>© {new Date().getFullYear()} Sarthak Kumar. All rights reserved.</p>
                    </footer>
                </div>
            </div>
        </section>
    );
};

export default Contact;
