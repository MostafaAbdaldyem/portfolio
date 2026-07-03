import PageChrome from '../components/PageChrome';
import Work from '../components/Work';

export default function WorkPage() {
  return (
    <>
      <PageChrome
        index="01"
        label="Work"
        title="Projects I've shipped"
        subtitle="Production URLs — not mockups."
      />
      <div className="page__body">
        <Work />
      </div>
    </>
  );
}
