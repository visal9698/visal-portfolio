import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Lenis from 'lenis';
import {
  ArrowDown, Download, Github, Linkedin, Mail, MapPin, Menu, Phone, Play,
  RotateCcw, X
} from 'lucide-react';
import Profile from './components/Profile/Profile';
import CampusCRM from './components/Projects/CampusCRM';
import SmartQueue from './components/Projects/SmartQueue';
import Skills from './components/Skills/Skills';
import Certificates from './components/Certificates/Certificates';
import './App.css';

const journey = [
  { season:'01', code:'S01 E01', title:'B.Com — Computer Applications', place:'Srinivasan College of Arts and Science', university:'Bharathidasan University', period:'2024–2027', detail:'Expected CGPA: 7.5', tags:['Education','B.Com','Computer Applications'] },
  { season:'02', code:'S02 E01', title:'Higher Secondary — HSC', place:'NLC Boys Higher Secondary School, Neyveli', university:'State Board', period:'2024', detail:'Percentage: 57%', tags:['Education','HSC'] },
  { season:'03', code:'S03 E01', title:'SSLC', place:'Government Higher Secondary School, Vadalur Pudhunagar', university:'State Board', period:'2022', detail:'Percentage: 51%', tags:['Education','SSLC'] },
  { season:'04', code:'S04 E01', title:'Full Stack Development Intern', place:'NoviTech R&D Pvt. Ltd.', university:'Internship', period:'2026', detail:'Developed frontend and backend modules for real-world application workflows.', tags:['Internship','Full Stack'] },
  { season:'05', code:'S05 E01', title:'MERN Stack Intern', place:'NoviTech R&D Pvt. Ltd.', university:'Internship', period:'2026', detail:'Built integrated features using MongoDB, Express.js, React.js and Node.js.', tags:['Internship','MERN'] },
];

const achievements = [
  ['Full Stack Development','Training','30 Days MasterClass','A structured full-stack development learning arc.'],
  ['MERN Stack','Internship','Three Months','Hands-on MongoDB, Express, React and Node.js experience.'],
  ['Power BI','Training','21 Days','Business intelligence and data visualization training.'],
  ['Data Analytics','Training','30 Days','Data analysis and reporting masterclass.'],
  ['UI/UX Design','Training','One Month','User interface and experience design training.'],
  ['AI & Employability','Training','Bootcamp','Claude AI and Wadhwani employability training.'],
];

export default function App() {
  const [entered,setEntered]=useState(false);
  const [profile,setProfile]=useState(sessionStorage.getItem('visal-profile') || 'visal');
  const [resumeOpen,setResumeOpen]=useState(false);
  const [project,setProject]=useState(null);
  const [introOpen,setIntroOpen]=useState(false);
  const [mobileMenu,setMobileMenu]=useState(false);
  const [hiddenNav,setHiddenNav]=useState(false);
  const lastScroll=useRef(0);

  useEffect(()=>{
    const stored=sessionStorage.getItem('visal-profile');
    if(stored) setEntered(true);
  },[]);

  useEffect(()=>{
    if(!entered) return;
    const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const touchDevice=window.matchMedia('(pointer: coarse)').matches;
    if(reduce||touchDevice||window.innerWidth<=768) return;
    const lenis=new Lenis({duration:1.05,smoothWheel:true,smoothTouch:false});
    let raf;
    const loop=(time)=>{lenis.raf(time);raf=requestAnimationFrame(loop)};
    raf=requestAnimationFrame(loop);
    return()=>{cancelAnimationFrame(raf);lenis.destroy()};
  },[entered]);

  useEffect(()=>{
    if(!entered) return;
    let frame=0;
    const onScroll=()=>{
      if(frame) return;
      frame=requestAnimationFrame(()=>{
        frame=0;
        const y=window.scrollY;
        const shouldHide=y>400&&y>lastScroll.current;
        lastScroll.current=y;
        setHiddenNav(current=>current===shouldHide?current:shouldHide);
      });
    };
    window.addEventListener('scroll',onScroll,{passive:true});
    return()=>{window.removeEventListener('scroll',onScroll);cancelAnimationFrame(frame)};
  },[entered]);

  useEffect(()=>{
    if(!resumeOpen&&!project&&!introOpen&&!mobileMenu) return;
    const onKey=(event)=>{
      if(event.key==='Escape'){setResumeOpen(false);setProject(null);setIntroOpen(false);setMobileMenu(false);}
    };
    window.addEventListener('keydown',onKey);
    return()=>window.removeEventListener('keydown',onKey);
  },[resumeOpen,project,introOpen,mobileMenu]);

  const enter=(selected)=>{setProfile(selected);setEntered(true);window.scrollTo(0,0)};
  const scrollTo=(id)=>{document.getElementById(id)?.scrollIntoView({behavior:'smooth'});setMobileMenu(false)};

  if(!entered) return <><div className="film-grain" aria-hidden/><Profile onEnter={enter}/></>;

  const sectionOrder=profile==='recruiter'
    ? ['resume','certificates','skills','projects','journey','about','moments']
    : profile==='developer'
      ? ['projects','skills','journey','certificates','about','moments','resume']
      : ['about','journey','projects','moments','skills','certificates','resume'];

  const sections={
    about:<About />,
    journey:<Journey />,
    projects:<Projects onDetails={(item)=>setProject(item)} />,
    moments:<Moments />,
    skills:<SkillsSection />,
    certificates:<CertificatesSection />,
    resume:<ResumeSection onOpen={()=>setResumeOpen(true)} />,
  };

  return (
    <div className="series">
      <div className="film-grain" aria-hidden />
      <header className={`navbar ${hiddenNav?'navbar--hidden':''}`}>
        <button type="button" className="brand" onClick={()=>scrollTo('top')} aria-label="Back to top">
          <span>VISAL</span><small>THE SERIES</small>
        </button>
        <nav aria-label="Main navigation">
          {[
            ['top','Home'],['about','About'],['journey','Journey'],['projects','Originals'],
            ['moments','Moments'],['skills','Skills'],['certificates','Certificates'],['contact','Contact']
          ].map(([id,label])=><button key={id} type="button" onClick={()=>scrollTo(id)}>{label}</button>)}
        </nav>
        <button type="button" className="navbar__profile" onClick={()=>scrollTo('top')} title={`Viewing as ${profile}`}>
          {profile.toUpperCase()}
        </button>
        <button type="button" className="navbar__menu" aria-label="Toggle menu" onClick={()=>setMobileMenu(v=>!v)}>
          {mobileMenu?<X/>:<Menu/>}
        </button>
      </header>
      <AnimatePresence>
        {mobileMenu&&<motion.nav className="mobile-nav" initial={{clipPath:'inset(0 0 100% 0)'}} animate={{clipPath:'inset(0 0 0 0)'}} exit={{clipPath:'inset(0 0 100% 0)'}}>
          {['top','about','journey','projects','moments','skills','certificates','contact'].map(id=>
            <button key={id} type="button" onClick={()=>scrollTo(id)}>{id==='top'?'Home':id[0].toUpperCase()+id.slice(1)}</button>)}
        </motion.nav>}
      </AnimatePresence>

      <main>
        <Hero profile={profile} onResume={()=>setResumeOpen(true)} onProjects={()=>scrollTo('projects')} onIntro={()=>setIntroOpen(true)} />
        {sectionOrder.map(id=><Scene id={id} key={id}>{sections[id]}</Scene>)}
        <Contact onReplay={()=>setEntered(false)} />
      </main>

      <AnimatePresence>
        {resumeOpen&&<ResumeModal onClose={()=>setResumeOpen(false)} />}
        {project&&<ProjectModal project={project} onClose={()=>setProject(null)} />}
        {introOpen&&<IntroModal onClose={()=>setIntroOpen(false)} />}
      </AnimatePresence>
    </div>
  );
}

function Scene({id,children}) {
  return <motion.section id={id} className={`scene scene--${id}`} initial={{opacity:.15,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.08}} transition={{duration:.9}}>
    {children}
  </motion.section>;
}

function Hero({profile,onResume,onProjects,onIntro}) {
  return (
    <section id="top" className="hero">
      <div className="hero__atmosphere" />
      <motion.div className="hero__portrait" initial={{clipPath:'inset(100% 0 0 0)',opacity:0}} animate={{clipPath:'inset(0 0 0 0)',opacity:1}} transition={{duration:1.4}}>
        <div className="hero__rim" />
        <img src="/profile.png" alt="Visal V" />
      </motion.div>
      <div className="hero__gradient" />
      <motion.div className="hero__copy" initial="hidden" animate="show" variants={{show:{transition:{staggerChildren:.09,delayChildren:.25}}}}>
        <motion.span className="hero__eyebrow" variants={copyItem}>VISAL — THE SERIES</motion.span>
        <motion.h1 variants={copyItem}>VISAL V</motion.h1>
        <motion.p className="hero__role" variants={copyItem}>Aspiring Developer</motion.p>
        <motion.div className="hero__meta" variants={copyItem}>
          <span>B.Com Computer Applications</span><i/><span>Srinivasan College of Arts and Science</span>
        </motion.div>
        <motion.p className="hero__intro" variants={copyItem}>
          Building practical web applications with React, JavaScript, Node.js and MongoDB—focused on solving real workflow problems.
        </motion.p>
        <motion.div className="hero__actions" variants={copyItem}>
          <button type="button" className="primary" onClick={onIntro}><Play size={18} fill="currentColor"/> Play Intro</button>
          <button type="button" className="secondary" onClick={onProjects}>View Projects</button>
          <button type="button" className="secondary" onClick={onResume}><Download size={17}/> View Resume</button>
        </motion.div>
        <motion.div className="hero__social" variants={copyItem}>
          <a href="https://github.com/visal9698" target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a>
          <a href="https://www.linkedin.com/in/visal-v-b4227631a" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a>
        </motion.div>
      </motion.div>
    </section>
  );
}

const copyItem={hidden:{opacity:0,y:24,filter:'blur(8px)'},show:{opacity:1,y:0,filter:'blur(0)',transition:{duration:.75}}};

function SectionHeading({kicker,title,aside}) {
  return <div className="gutter section-heading" style={{display:'flex',alignItems:'end',justifyContent:'space-between',gap:20,flexWrap:'wrap'}}>
    <div><p className="section-heading__kicker">{kicker}</p><h2>{title}</h2></div>{aside}
  </div>;
}

function About(){
  return <>
    <SectionHeading kicker="The Pilot" title="About Me"/>
    <div className="gutter about-layout">
      <div className="about-layout__portrait"><img src="/profile.png" alt="Visal V"/><span>STARRING · VISAL V</span></div>
      <div>
        <p className="about-layout__quote">“Motivated B.Com Computer Applications student with a strong foundation in full-stack web development and database management. Hands-on experience through internships in MERN stack and web development, along with practical project experience in building web applications. Adept at problem-solving and eager to contribute as an entry-level Software Developer.”</p>
        <dl className="about-facts">
          <div><dt>Now</dt><dd>B.Com — Computer Applications</dd><small>2024–2027</small></div>
          <div><dt>College</dt><dd>Srinivasan College of Arts and Science</dd><small>Bharathidasan University</small></div>
          <div><dt>Based in</dt><dd>Cuddalore, Tamil Nadu</dd><small>India</small></div>
          <div><dt>Focus</dt><dd>Full Stack Development</dd><small>React · Node · MongoDB</small></div>
        </dl>
      </div>
    </div>
  </>;
}

function Journey(){
  const [active,setActive]=useState(0);
  const item=journey[active];
  return <>
    <SectionHeading kicker="5 Seasons" title="My Journey"/>
    <div className="gutter journey-tabs rail" role="tablist">
      {journey.map((entry,index)=><button key={entry.season} type="button" role="tab" aria-selected={active===index} className={active===index?'active':''} onClick={()=>setActive(index)}>
        <small>SEASON {entry.season}</small>{entry.title}
      </button>)}
    </div>
    <AnimatePresence mode="wait">
      <motion.div key={item.season} className="gutter journey-detail" initial={{opacity:0,x:30}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-30}}>
        <p>{item.code} · {item.period}</p><h3>{item.title}</h3><h4>{item.place}</h4><span>{item.university}</span>
        <p className="journey-detail__description">{item.detail}</p>
        <div>{item.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
      </motion.div>
    </AnimatePresence>
  </>;
}

function Projects({onDetails}) {
  const [active,setActive]=useState(null);
  return <>
    <SectionHeading kicker="Originals" title="Projects"/>
    <div className="gutter project-rail rail">
      <CampusCRM onDetails={()=>onDetails({
        title:'Campus CRM Management System',type:'Administrative • Full Stack',
        description:'An administrative platform to manage student, faculty and academic records.',
        features:['Automated attendance tracking','Internal marks management','Leave request management','Role-based access control','Admin, Faculty and Student modules'],
        tech:['React.js','JavaScript','Node.js','MongoDB']
      })}/>
      <SmartQueue onDetails={()=>onDetails({
        title:'Smart Queue Management System',type:'Booking • Real-Time Scheduling',
        description:'An online token booking platform featuring real-time queue tracking and token generation.',
        features:['Online token booking','Real-time queue tracking','Token generation','Queue scheduling','Reduced waiting time through streamlined scheduling'],
        tech:['HTML','CSS','JavaScript','React.js','Node.js']
      })}/>
    </div>
  </>;
}

function ProjectModal({project,onClose}) {
  useEffect(()=>{
    document.body.style.overflow='hidden';
    return()=>{document.body.style.overflow=''};
  },[]);
  return <motion.div className="project-modal" role="dialog" aria-modal="true" aria-label={project.title}
    initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
    <button type="button" className="project-modal__close" aria-label="Close project" onClick={onClose}><X/></button>
    <motion.div className="project-modal__panel" initial={{y:40,scale:.98}} animate={{y:0,scale:1}} exit={{y:30,opacity:0}}>
      <p>{project.type}</p><h2>{project.title}</h2><p className="project-modal__description">{project.description}</p>
      <div className="project-modal__grid">
        <div><h3>Key Features</h3><ul>{project.features.map(feature=><li key={feature}>✓ {feature}</li>)}</ul></div>
        <div><h3>Tech Stack</h3><div className="project-modal__tech">{project.tech.map(item=><span key={item}>{item}</span>)}</div></div>
      </div>
    </motion.div>
  </motion.div>;
}

function Moments(){
  return <>
    <SectionHeading kicker="Awards Season" title="Top Moments"/>
    <div className="gutter moments-grid">
      {achievements.map(([title,type,detail,description],index)=><motion.article key={title} initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:index*.06}}>
        <small>{type}</small><h3>{title}</h3><strong>{detail}</strong><p>{description}</p>
      </motion.article>)}
    </div>
  </>;
}

function SkillsSection(){
  return <><SectionHeading kicker="Genres" title="My Skills" aside={<p className="skills-aside">Select a category to explore the skill set.</p>}/><div className="gutter"><Skills/></div></>;
}
function CertificatesSection(){
  return <><SectionHeading kicker="Credentials" title="Certificates" aside={<p className="skills-aside">View the original certificate image.</p>}/><div className="gutter"><Certificates/></div></>;
}

function ResumeSection({onOpen}) {
  return <div className="gutter resume-strip">
    <div><p>Resume</p><h2>The Full Story</h2></div>
    <div className="resume-strip__actions">
      <button type="button" className="primary" onClick={onOpen}>View Resume</button>
      <a className="secondary" href="/resume.pdf" download="VISAL-V-Resume.pdf"><Download size={16}/> Download Resume</a>
    </div>
  </div>;
}

function IntroModal({ onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);
  const slides = [
    ['Education', 'B.Com — Computer Applications', 'Srinivasan College of Arts and Science', '2024–2027'],
    ['Skills', 'Full Stack Development', 'HTML5 • CSS3 • React.js • JavaScript • Node.js • Express.js • MongoDB', 'Git • GitHub • REST APIs'],
    ['Training', 'MERN Stack & Full Stack Intern', 'NoviTech R&D Pvt. Ltd.', '2026'],
    ['Next', 'Aspiring Developer', 'Cuddalore, Tamil Nadu', 'Open to opportunities'],
  ];
  return (
    <motion.div className="intro-modal" role="dialog" aria-modal="true" aria-label="Play Intro"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <button type="button" className="intro-modal__close" aria-label="Close introduction" onClick={onClose}><X /></button>
      <motion.div className="intro-modal__portrait" initial={{ scale: 1.12, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1 }}>
        <img src="/profile.png" alt="Portrait of Visal V" />
      </motion.div>
      <motion.div className="intro-modal__copy" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: .3, duration: .8 }}>
        <p>VISAL V — THE SERIES</p>
        {slides.map(([kicker, title, line, chip], index) => (
          <motion.article key={title} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .5 + index * .18 }}>
            <small>{kicker}</small>
            <h2>{title}</h2>
            <span>{line}</span>
            <strong>{chip}</strong>
          </motion.article>
        ))}
      </motion.div>
    </motion.div>
  );
}

function ResumeModal({onClose}) {
  useEffect(()=>{
    document.body.style.overflow='hidden';
    return()=>{document.body.style.overflow=''};
  },[]);
  return <motion.div className="resume-modal" role="dialog" aria-modal="true" aria-label="Resume"
    initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
    <div className="resume-modal__bar">
      <strong>The Full Story</strong>
      <div>
        <a href="/resume.pdf" download="VISAL-V-Resume.pdf"><Download size={16}/> Download</a>
        <button type="button" aria-label="Close resume" onClick={onClose}><X/></button>
      </div>
    </div>
    <iframe title="Visal V resume" src="/resume.pdf#view=FitH" />
  </motion.div>;
}

function Contact({onReplay}) {
  return <section id="contact" className="contact">
    <div className="contact__glow" />
    <p>The Next Episode</p><h2>TO BE CONTINUED…</h2>
    <h3>VISAL V</h3><small>ASPIRING DEVELOPER</small>
    <div className="contact__actions">
      <a className="primary" href="mailto:visalvrp@gmail.com">Let&apos;s Build</a>
      <a className="secondary" href="https://github.com/visal9698" target="_blank" rel="noreferrer">GitHub</a>
      <a className="secondary" href="https://www.linkedin.com/in/visal-v-b4227631a" target="_blank" rel="noreferrer">LinkedIn</a>
    </div>
    <div className="contact__details">
      <a href="mailto:visalvrp@gmail.com"><Mail/> visalvrp@gmail.com</a>
      <a href="tel:+919698493073"><Phone/> +91 9698493073</a>
      <span><MapPin/> Cuddalore, Tamil Nadu</span>
    </div>
    <button type="button" className="contact__replay" onClick={()=>{sessionStorage.removeItem('visal-profile');onReplay();window.scrollTo(0,0)}}><RotateCcw/> Replay Opening</button>
    <footer>© {new Date().getFullYear()} Visal V. A personal, streaming-inspired portfolio.</footer>
  </section>;
}
