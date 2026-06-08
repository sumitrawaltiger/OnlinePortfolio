import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

function App() {
  return (
    <div className="card">
      <Avatar />
      <div className="data">
        <Intro />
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
        Full-stack web developer expert in Java,Python and Typescript. When not coding I like to do swimming, play badminton or just enjoy Sun at the beach.
      </p>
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


const rootElement = document.getElementById('root');
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <App />
  </StrictMode>,
);
