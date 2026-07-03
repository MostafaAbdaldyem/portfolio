import PageChrome from '../components/PageChrome';
import Stack from '../components/Stack';

export default function StackPage() {
  return (
    <>
      <PageChrome
        index="03"
        label="Stack"
        title="What I work with"
        subtitle="Tools from real projects — not a buzzword dump."
      />
      <div className="page__body">
        <Stack />
      </div>
    </>
  );
}
