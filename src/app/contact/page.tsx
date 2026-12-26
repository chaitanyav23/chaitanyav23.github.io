import type { Metadata } from 'next';
import { ContactSection } from '@/components/contact/ContactSection';
import { WritingSection } from '@/components/writing/WritingSection';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact Chaitanya Vishnoi — email, GitHub, and LinkedIn.',
};

export default function ContactPage() {
  return (
    <div className="pt-16 sm:pt-20">
      <ContactSection headingAs="h1" />
      <WritingSection />
    </div>
  );
}
