import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Skills.css';

const categories = [
  { id:'programming', title:'Programming', skills:['JavaScript','REST APIs'] },
  { id:'frontend', title:'Frontend', skills:['HTML5','CSS3','JavaScript','React.js'] },
  { id:'backend', title:'Backend', skills:['Node.js','Express.js','REST APIs','MongoDB'] },
  { id:'database', title:'Database', skills:['MongoDB'] },
  { id:'tools', title:'Tools', skills:['Git','GitHub','VS Code','MS Excel','MS Office'] },
  { id:'core', title:'Core Concepts', skills:['REST APIs','Responsive Web Design','Basic UI/UX'] },
];

export default function Skills() {
  const [active,setActive]=useState(0);
  const category=categories[active];
  return (
    <div className="skills-layout">
      <div className="skills-tabs rail" role="tablist" aria-label="Skill categories">
        {categories.map((item,index)=>(
          <button key={item.id} type="button" role="tab" aria-selected={active===index}
            className={active===index?'active':''} onClick={()=>setActive(index)}>
            {item.title}<small>{item.skills.length} skills</small>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={category.id} className="skills-grid"
          initial={{opacity:0,x:30}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-30}}
          transition={{duration:.45}}>
          {category.skills.map((skill,index)=>(
            <motion.div className="skill-card" key={skill}
              initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}
              transition={{delay:index*.055}}>
              <span className="skill-card__mono">{skill.slice(0,2).toUpperCase()}</span>
              <strong>{skill}</strong>
              <div className="skill-card__line"><span /></div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
