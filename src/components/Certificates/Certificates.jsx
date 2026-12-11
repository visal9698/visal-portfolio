import { memo, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import PowerBI from './PowerBI';
import MERNStack from './MERNStack';
import FullStack from './FullStack';
import DataAnalytics from './DataAnalytics';
import UIUX from './UIUX';
import ClaudeAI from './ClaudeAI';
import Wadhwani from './Wadhwani';
import CertificateCard from './CertificateCard';
import './Certificates.css';

const CertificateGrid = memo(function CertificateGrid({ onOpen, animateCards }) {
  const cardProps={onOpen,animate:animateCards};
  return (
    <div className="certificate-grid">
      <PowerBI {...cardProps}/>
      <MERNStack {...cardProps}/>
      <FullStack {...cardProps}/>
      <DataAnalytics {...cardProps}/>
      <UIUX {...cardProps}/>
      <ClaudeAI {...cardProps}/>
      <Wadhwani {...cardProps}/>
      <CertificateCard
        title="SQL"
        detail="SQL (Structured Query Language) training"
        org="NoviTech R&D Pvt. Ltd."
        image="/certificates/SQL.png"
        {...cardProps}
      />
      <CertificateCard
        title="SQL Hiring Secrets"
        detail="3 Hour BootCamp — 30.07.2026"
        org="NoviTech R&D Pvt. Ltd."
        image="/certificates/SQLHiringSecrets.png"
        {...cardProps}
      />
    </div>
  );
});

export default function Certificates() {
  const [selected,setSelected]=useState(null);
  const [smallViewport,setSmallViewport]=useState(()=>window.matchMedia('(max-width: 768px), (pointer: coarse)').matches);
  const reducedMotion=useReducedMotion();
  const animateCards=!smallViewport&&!reducedMotion;

  useEffect(()=>{
    const query=window.matchMedia('(max-width: 768px), (pointer: coarse)');
    const update=()=>setSmallViewport(query.matches);
    query.addEventListener('change',update);
    return()=>query.removeEventListener('change',update);
  },[]);

  useEffect(()=>{
    if(!selected) return;
    const onKey=(event)=>event.key==='Escape'&&setSelected(null);
    window.addEventListener('keydown',onKey);
    document.body.style.overflow='hidden';
    return()=>{window.removeEventListener('keydown',onKey);document.body.style.overflow='';};
  },[selected]);
  const open=useCallback((certificate)=>setSelected(certificate),[]);
  return (
    <>
      <CertificateGrid onOpen={open} animateCards={animateCards}/>
      <AnimatePresence>
        {selected&&(
          <motion.div className="certificate-modal" role="dialog" aria-modal="true" aria-label={selected.title}
            initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setSelected(null)}>
            <button type="button" className="certificate-modal__close" aria-label="Close certificate" onClick={()=>setSelected(null)}><X/></button>
            <motion.img src={selected.image} alt={selected.title} onClick={(event)=>event.stopPropagation()}
              initial={{scale:.92,y:30}} animate={{scale:1,y:0}} exit={{scale:.96,y:20}} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

