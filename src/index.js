import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import InfosysLogo from './assets/infosys.svg';
import MercedesLogo from './assets/mercedes-benz.svg';
import PublicisLogo from './assets/publicissapient.svg';
import CredlyLogo from './assets/credly.svg';
import LinkedInLogo from './assets/linkedin.svg';
import GitHubLogo from './assets/github.svg';

function App() {
  return (
    <div className="card">
      <Avatar />
      <div className="data">
        <Intro />
        <Certifications />
        <Experience />
        <SkillList />
      </div>
    </div>
  );
}

function Avatar() {
  return <img className="avatar" src="sumit.jpg" alt="Sumit Rawal" />;
}

function Intro() {
  return (
    <div>
      <h1>Sumit Rawal</h1>
      <p>
        Full-stack web developer expert in Java,Python and Typescript. When not
        coding I like to do swimming, play badminton or just enjoy Sun at the
        beach.
      </p>
      <div className="links">
        <a
          href="https://www.credly.com/users/sumit-rawal658/badges#credly"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img className="link-icon" src={CredlyLogo} alt="Credly" />
          Credly
        </a>
        <a
          href="https://www.linkedin.com/in/lawyersumitrawal"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img className="link-icon" src={LinkedInLogo} alt="LinkedIn" />
          LinkedIn
        </a>
        <a
          href="https://github.com/sumitrawaltiger/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img className="link-icon" src={GitHubLogo} alt="GitHub" />
          GitHub
        </a>
      </div>
    </div>
  );
}

function SkillList() {
  return (
    <div className="skill-list">
      <Skill skill="JavaScript" emoji="💪" color="blue" />

      <Skill skill="TypeScript" emoji="💪" color="orange" />

      <Skill skill="React" emoji="💪" color="blue" />

      <Skill skill="React Native" emoji="📱" color="#58c7e8" />

      <Skill skill="Next JS" emoji="🚀" color="#222" textColor="white" />

      <Skill skill="J2SE" emoji="☕" color="#9b5de5" />

      <Skill skill="J2EE" emoji="💼" color="#9b5de5" />

      <Skill skill="JPA" emoji="📚" color="#55c947" />

      <Skill skill="Spring Boot" emoji="🌿" color="#55c947" />

      <Skill skill="Microservices" emoji="🔗" color="#28b6bd" />

      <Skill skill="Python" emoji="🐍" color="#2563eb" />

      <Skill skill="Devops" emoji="⚙️" color="orangered" />
    </div>
  );
}

function Skill({ skill, emoji, color, textColor = 'black' }) {
  return (
    <span
      className="skill"
      style={{
        backgroundColor: color,

        color: textColor,
      }}
    >
      {skill} {emoji}
    </span>
  );
}

function Certifications() {
  return (
    <div className="certs">
      <h3>Certifications</h3>
      <p>
        7x AWS certified • 2x Azure certified • Kubernetes & Terraform certified
        architect.
      </p>
      <p>Also certified in Java, Python and Spring.</p>
    </div>
  );
}

function Experience() {
  return (
    <div className="experience">
      <h3>Experience</h3>
      <ul className="company-list">
        <li className="company-item">
          <img className="company-logo" src={InfosysLogo} alt="Infosys logo" />
          <span>Infosys (for client Honda Cars India Limited)</span>
        </li>
        <li className="company-item">
          <img
            className="company-logo"
            src={MercedesLogo}
            alt="Mercedes Benz logo"
          />
          <span>Mercedes Benz</span>
        </li>
        <li className="company-item">
          <img
            className="company-logo"
            src={PublicisLogo}
            alt="Publicis Sapient logo"
          />
          <span>Publicis Sapient (for Nissan Global)</span>
        </li>
      </ul>
      <p>12 years of experience as a Java Full Stack developer.</p>
    </div>
  );
}

const rootElement = document.getElementById('root');
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <App />
  </StrictMode>,
);
