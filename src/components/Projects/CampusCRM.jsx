import { Building2, Github, Play } from 'lucide-react';
import './CampusCRM.css';

export default function CampusCRM({ onDetails }) {
  const tech = ['React.js','JavaScript','Node.js','MongoDB'];
  return (
    <article className="project-card campus-crm">
      <div className="project-card__art" aria-hidden>
        <div className="project-card__glow" />
        <Building2 />
        <span>CAMPUS</span>
      </div>
      <div className="project-card__content">
        <p className="project-card__genre">Administrative • Full Stack</p>
        <h3>Campus CRM Management System</h3>
        <p>Developed an administrative platform to manage student, faculty and academic records.</p>
        <div className="project-card__badges">{tech.map((item)=><span key={item}>{item}</span>)}</div>
        <div className="project-card__actions">
          <button type="button" onClick={onDetails}><Play size={16} fill="currentColor" /> View Details</button>
          <span title="GitHub link not provided">GitHub unavailable</span>
        </div>
      </div>
    </article>
  );
}
