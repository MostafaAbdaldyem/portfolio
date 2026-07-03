import PageChrome from '../components/PageChrome';
import Contact from '../components/Contact';

export default function ContactPage() {
  return (
    <>
      <PageChrome
        index="04"
        label="Contact"
        title="Let's build something real"
        subtitle="Freelance, full-time, or a one-off — tell me what you need."
      />
      <div className="page__body page__body--center">
        <Contact />
      </div>
    </>
  );
}
