import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Play, SkipForward, UserRound, Users } from 'lucide-react';
import './Profile.css';

export default function Profile({ onEnter }) {
  const [beat, setBeat] = useState(0);
  const [stage, setStage] = useState('opening');

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setBeat(6);
      return;
    }
    const times = [300, 1900, 2700, 3500, 4400, 5100];
    const timers = times.map((time, index) => window.setTimeout(() => setBeat(index + 1), time));
    const skip = (event) => {
      if (event.key === 'Enter' || event.key === 'Escape') setStage('profiles');
    };
    window.addEventListener('keydown', skip);
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener('keydown', skip);
    };
  }, []);

  const enter = (profile) => {
    sessionStorage.setItem('visal-profile', profile);
    onEnter(profile);
  };

  return (
    <AnimatePresence mode="wait">
      {stage === 'opening' ? (
        <motion.div
          className="opening"
          key="opening"
          exit={{ opacity: 0, scale: 1.04, filter: 'blur(12px)' }}
          transition={{ duration: .8 }}
          role="dialog"
          aria-label="Opening titles"
        >
          <div className={`opening__letter opening__letter--top ${beat >= 6 ? 'opening__letter--up' : ''}`} />
          <div className={`opening__letter opening__letter--bottom ${beat >= 6 ? 'opening__letter--down' : ''}`} />
          <div className="opening__glow" />

          {beat === 1 && (
            <motion.div className="opening__studio" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              A VISAL ORIGINAL
            </motion.div>
          )}

          <motion.img
            className="opening__portrait"
            src="/profile.png"
            alt="Portrait of Visal V"
            initial={{ opacity: 0, scale: 1.12, filter: 'blur(18px)' }}
            animate={beat >= 4 ? { opacity: 1, scale: 1, x: '-50%', filter: 'blur(0)' } : { x: '-50%' }}
            transition={{ duration: 1.3 }}
          />

          <div className="opening__titles">
            <motion.h1
              initial={{ opacity: 0, scale: 1.3, filter: 'blur(20px)', letterSpacing: '.5em' }}
              animate={beat >= 2 ? { opacity: 1, scale: 1, filter: 'blur(0)', letterSpacing: '.04em', y: beat >= 4 ? '-27vh' : 0 } : {}}
              transition={{ duration: 1.2 }}
            >
              VISAL
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, letterSpacing: '1.4em' }}
              animate={beat >= 3 ? { opacity: 1, letterSpacing: '.7em', y: beat >= 4 ? '-27vh' : 0 } : {}}
            >
              THE SERIES
            </motion.p>
          </div>

          <motion.div className="opening__bottom" initial={{ opacity: 0 }} animate={beat >= 5 ? { opacity: 1 } : {}}>
            <p>Aspiring Developer • B.Com Computer Applications</p>
            {beat >= 6 && (
              <motion.button
                type="button"
                onClick={() => setStage('profiles')}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: .96 }}
              >
                <Play size={18} fill="currentColor" /> Play
              </motion.button>
            )}
          </motion.div>

          {beat < 6 && (
            <button type="button" className="opening__skip" onClick={() => setStage('profiles')}>
              <SkipForward size={14} /> Skip intro
            </button>
          )}
        </motion.div>
      ) : (
        <motion.div
          className="profiles"
          key="profiles"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.06 }}
          transition={{ duration: .7 }}
          role="dialog"
          aria-label="Who's watching?"
        >
          <h2>Who's watching?</h2>
          <div className="profiles__cards">
            <ProfileCard name="VISAL" detail="The full series" accent="visal" icon={<img src="/profile.png" alt="" />} onPick={() => enter('visal')} />
            <ProfileCard name="RECRUITER" detail="Resume, achievements & skills" accent="recruiter" icon={<Users />} onPick={() => enter('recruiter')} />
            <ProfileCard name="DEVELOPER" detail="Projects, stack & GitHub" accent="developer" icon={<UserRound />} onPick={() => enter('developer')} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ProfileCard({ name, detail, accent, icon, onPick }) {
  return (
    <motion.button
      type="button"
      className={`profile-card profile-card--${accent}`}
      onClick={onPick}
      whileHover={{ y: -10, scale: 1.03 }}
      whileTap={{ scale: .97 }}
    >
      <span className="profile-card__avatar">{icon}</span>
      <strong>{name}</strong>
      <small>{detail}</small>
    </motion.button>
  );
}
