import { marqueeItems } from '../data/content';

export default function Marquee() {
  const row = [...marqueeItems, ...marqueeItems];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {row.map((item, i) => (
          <span key={`${item}-${i}`}>
            {item}
            <i>◆</i>
          </span>
        ))}
      </div>
    </div>
  );
}
