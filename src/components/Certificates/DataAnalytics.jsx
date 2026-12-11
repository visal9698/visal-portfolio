import './DataAnalytics.css';
import CertificateCard from './CertificateCard';
export default function DataAnalytics({ onOpen }) {
 return (
  <>
   <CertificateCard title="Data Analytics — MasterClass" detail="30 Days MasterClass" org="NoviTech R&D Pvt. Ltd." image="/certificates/DataAnalyticsMasterClass.png" onOpen={onOpen} />
   <CertificateCard title="Data Analytics — Internship" detail="One Month Internship" org="NoviTech R&D Pvt. Ltd." image="/certificates/DataAnalyticsInternship.png" onOpen={onOpen} />
  </>
 );
}
