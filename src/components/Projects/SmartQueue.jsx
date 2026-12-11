import { Clock3, Github, Play } from 'lucide-react';
import './SmartQueue.css';

export default function SmartQueue({ onDetails }) {
  const tech = ['HTML','CSS','JavaScript','React.js','Node.js'];
  return (
    <article className="project-card smart-queue">
      <div className="project-card__art" aria-hidden>
        <div className="project-card__glow" />
        <Clock3 />
        <span>QUEUE</span>
      </div>
      <div className="project-card__content">
        <p className="project-card__genre">Booking • Real-Time Scheduling</p>
        <h3>Smart Queue Management System</h3>
        <p>An online token booking platform featuring real-time queue tracking and token generation.</p>
        <div className="project-card__badges">{tech.map((item)=><span key={item}>{item}</span>)}</div>
        <div className="project-card__actions">
          <button type="button" onClick={onDetails}><Play size={16} fill="currentColor" /> View Details</button>
          <span title="GitHub link not provided">GitHub unavailable</span>
        </div>
      </div>
    </article>
  );
}
