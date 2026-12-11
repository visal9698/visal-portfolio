import './MERNStack.css';
import CertificateCard from './CertificateCard';
export default function MERNStack({ onOpen }) {
 return <CertificateCard title="MERN Stack" detail="Three Months Internship" org="NoviTech R&D Pvt. Ltd." image="/certificates/MERNStack.png" onOpen={onOpen}/>;
}
