import { memo } from 'react';
import { motion } from 'framer-motion';
import { Eye } from 'lucide-react';

function CertificateCard({ title, detail, org, image, onOpen, animate = true }) {
  const Article=animate?motion.article:'article';
  const animationProps=animate?{
    initial:{opacity:0,y:30},
    whileInView:{opacity:1,y:0},
    viewport:{once:true},
    transition:{duration:.45},
  }:{};

  return (
    <Article className="certificate-card" {...animationProps}>
      <button type="button" className="certificate-card__preview" onClick={() => onOpen({ title, image })} aria-label={`View ${title} certificate`}>
        <img src={image} alt={`${title} certificate`} loading="lazy" decoding="async" fetchPriority="low" />
      </button>
      <div className="certificate-card__body">
        <p>{org}</p>
        <h3>{title}</h3>
        <small>{detail}</small>
        <button type="button" onClick={() => onOpen({ title, image })}>
          <Eye size={16} /> View Certificate
        </button>
      </div>
    </Article>
  );
}

export default memo(CertificateCard);
