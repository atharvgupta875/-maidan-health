import { lazy, Suspense } from 'react';
import Hero from '../components/Hero';
import TrustStats from '../components/TrustStats';
import FeaturedServices from '../components/FeaturedServices';
import WhyChooseUs from '../components/WhyChooseUs';
import Awards from '../components/Awards';
import InsuranceLogos from '../components/InsuranceLogos';
import BranchExperience from '../components/BranchExperience';
import PatientReviews from '../components/PatientReviews';
import LatestNews from '../components/LatestNews';
import { useNavigate } from 'react-router-dom';

const DoctorDirectory = lazy(() => import('../components/DoctorDirectory'));

const DirectorySkeleton = () => (
  <section className="relative py-24 md:py-32 px-6 md:px-12 lg:px-16">
    <div className="max-w-6xl mx-auto">
      <div className="skeleton h-8 w-64 rounded-xl mb-4 mx-auto" />
      <div className="skeleton h-4 w-96 rounded-lg mb-12 mx-auto" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {[1,2,3,4,5,6].map(i => (
          <div key={i} className="liquid-glass-card rounded-2xl p-7">
            <div className="skeleton h-24 w-24 rounded-2xl mb-5" />
            <div className="skeleton h-6 w-48 rounded-lg mb-3" />
            <div className="skeleton h-4 w-full rounded-lg mb-2" />
            <div className="skeleton h-4 w-3/4 rounded-lg" />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default function Home() {
  const navigate = useNavigate();

  const handleSelectService = (id: string) => {
    navigate(`/departments/${id}`);
  };


  return (
    <>
      <Hero />
      <TrustStats />
      <FeaturedServices onSelectService={handleSelectService} />
      <WhyChooseUs />
      <Awards />
      <InsuranceLogos />
      <BranchExperience />
      <div className="section-divider" />

      <Suspense fallback={<DirectorySkeleton />}>
        <DoctorDirectory onSelectDoctor={(doc) => navigate(`/doctors/${doc.id}`)} />
      </Suspense>

      <PatientReviews />
      <LatestNews />
    </>
  );
}
