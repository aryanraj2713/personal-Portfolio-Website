import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { personalInfo, experience } from '@/lib/data'
import Sculpture from '../sculpture'

export default function Hero() {
  return (
    <section id="home" className="intro">
      <div className="hero-copy">
        <h1>
          {personalInfo.name.split(' ')[0]}{' '}
          <em>{personalInfo.name.split(' ').slice(1).join(' ')}</em>
        </h1>
        <p className="intro-role">{personalInfo.title}</p>
        <p className="intro-description">{personalInfo.subtitle}</p>
        <div className="intro-actions">
          <a href="#projects" className="hero-button hero-button-primary">
            View projects <ArrowDown size={17} />
          </a>
          <a href="#contact" className="hero-button hero-button-secondary">
            Let’s talk <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="profiles">
          {personalInfo.socials.map(({ label, url }) => (
            <a
              key={label}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
            >
              {label === 'GitHub' ? (
                <Github />
              ) : label === 'LinkedIn' ? (
                <Linkedin />
              ) : label === 'X' ? (
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M2 2h6l5.2 7 6-7H22l-7.6 8.7L22.5 22h-6.1l-5.7-7.8L4 22H1.3l8.2-9.5zm3.6 1.8 11.7 16.4H19L7.2 3.8z" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <ellipse cx="7" cy="12" rx="7" ry="7" />
                  <ellipse cx="18" cy="12" rx="3" ry="6.6" />
                  <ellipse cx="23" cy="12" rx="1" ry="6" />
                </svg>
              )}
            </a>
          ))}
          <a
            href={`mailto:${personalInfo.email}`}
            aria-label="Email Aryan"
            title={personalInfo.email}
          >
            <Mail />
          </a>
        </div>
      </div>
      <Sculpture />
      <div className="intro-foot">
        <a href="#work">
          Currently at {experience[0].company} <ArrowDown size={15} />
        </a>
        <span>
          <MapPin size={15} />
          {personalInfo.location}
        </span>
      </div>
    </section>
  )
}
