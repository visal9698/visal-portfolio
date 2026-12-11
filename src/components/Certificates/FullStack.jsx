import './FullStack.css';
import CertificateCard from './CertificateCard';
export default function FullStack({ onOpen }) {
 return (
  <>
   <CertificateCard title="Full Stack Development — MasterClass" detail="30 Days MasterClass" org="NoviTech R&D Pvt. Ltd." image="/certificates/FullStackMasterClass.png" onOpen={onOpen} />
   <CertificateCard title="Full Stack Development — Internship" detail="One Month Internship" org="NoviTech R&D Pvt. Ltd." image="/certificates/FullStackInternship.png" onOpen={onOpen} />
  </>
 );
}
