import PageChrome from '../components/PageChrome';
import About from '../components/About';

export default function AboutPage() {
  return (
    <>
      <PageChrome
        index="02"
        label="About"
        title="Egyptian developer, global delivery"
        subtitle="Cairo-based · shipping for clients in Egypt and abroad."
      />
      <div className="page__body">
        <About />
      </div>
    </>
  );
}
