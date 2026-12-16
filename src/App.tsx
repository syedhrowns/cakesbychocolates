import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { OurStory } from './components/OurStory';
import { MenuShowcase } from './components/MenuShowcase';
import { CupcakeBar } from './components/CupcakeBar';
import { SignatureCakes } from './components/SignatureCakes';
import { VisitUs } from './components/VisitUs';
import { EnquiryModal } from './components/EnquiryModal';
import { ScrollProgressBar } from './components/ScrollProgressBar';

export function App() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquirySubject, setEnquirySubject] = useState<string | undefined>(
    undefined
  );

  const handleOpenEnquiry = (subject?: string) => {
    setEnquirySubject(subject);
    setEnquiryOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#2E201C]">
      <ScrollProgressBar />
      <Navbar onOpenEnquiry={handleOpenEnquiry} />
      <main>
        <HeroSection onOpenEnquiry={handleOpenEnquiry} />
        <OurStory />
        <MenuShowcase onOpenEnquiry={handleOpenEnquiry} />
        <CupcakeBar onOpenEnquiry={handleOpenEnquiry} />
        <SignatureCakes onOpenEnquiry={handleOpenEnquiry} />
        <VisitUs onOpenEnquiry={handleOpenEnquiry} />
      </main>
      <EnquiryModal
        open={enquiryOpen}
        initialSubject={enquirySubject}
        onClose={() => setEnquiryOpen(false)}
      />
    </div>
  );
}

export default App;
