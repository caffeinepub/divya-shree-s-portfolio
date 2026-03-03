import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import ProfessionalSummary from './components/ProfessionalSummary';
import EducationSection from './components/EducationSection';
import TechnicalSkills from './components/TechnicalSkills';
import AcademicProjects from './components/AcademicProjects';
import CertificationsAchievements from './components/CertificationsAchievements';
import LanguagesSection from './components/LanguagesSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />
      <main className="flex-1">
        <HeroSection />
        <ProfessionalSummary />
        <EducationSection />
        <TechnicalSkills />
        <AcademicProjects />
        <CertificationsAchievements />
        <LanguagesSection />
      </main>
      <Footer />
    </div>
  );
}
