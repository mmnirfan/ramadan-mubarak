import {
  Header,
  HeroSection,
  RegistrationForm,
  RamadanTimetableSection,
  CancellationSection,
  ImportantDatesSection,
  RamadanDuasSection,
  GuidelinesSection,
  EidSection,
  FastingTipsSection,
  ContactSection,
  Footer,
  Background,
} from '@/components';
import { RamadanScheduleProvider } from '@/components/RamadanScheduleProvider';

export default function Home() {
  return (
    <RamadanScheduleProvider>
      <div className="min-h-screen bg-linear-to-br from-slate-950 via-indigo-950 to-slate-950 text-white overflow-hidden relative">
        {/* Background Elements */}
        <Background />

        {/* Header */}
        <Header />

        {/* Hero Section */}
        <HeroSection />

        {/* Sehri & Iftar Timetable */}
        <RamadanTimetableSection />

        {/* Section Divider */}
        <div className="section-divider max-w-4xl mx-auto my-8" />

        {/* Registration Form */}
        <RegistrationForm />

        {/* Sehri Cancellation (opens a dialog) */}
        <CancellationSection />

        {/* Section Divider */}
        <div className="section-divider max-w-4xl mx-auto my-8" />

        {/* Important Dates */}
        <ImportantDatesSection />

        {/* Section Divider */}
        <div className="section-divider max-w-4xl mx-auto my-8" />

        {/* Sehri Service Guidelines */}
        <GuidelinesSection />

        {/* Section Divider */}
        <div className="section-divider max-w-4xl mx-auto my-8" />

        {/* Ramadan Duas */}
        <RamadanDuasSection />

        {/* Section Divider */}
        <div className="section-divider max-w-4xl mx-auto my-8" />

        {/* Eid Celebration */}
        <EidSection />

        {/* Section Divider */}
        <div className="section-divider max-w-4xl mx-auto my-8" />

        {/* Fasting Tips */}
        <FastingTipsSection />

        {/* Contact Section */}
        <ContactSection />

        {/* Footer */}
        <Footer />
      </div>
    </RamadanScheduleProvider>
  )
}
