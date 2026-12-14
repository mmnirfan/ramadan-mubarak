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
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/site'

export default function Home() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        inLanguage: ['en', 'ur'],
      },
      {
        '@type': 'WebApplication',
        '@id': `${SITE_URL}/#app`,
        name: SITE_NAME,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        applicationCategory: 'LifestyleApplication',
        operatingSystem: 'Web',
        inLanguage: ['en', 'ur'],
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />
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
    </>
  )
}
