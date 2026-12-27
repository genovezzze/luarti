import type { Dict } from "@/lib/i18n";
import { Tick } from "./Icons";

type Props = { dict: Dict["difference"] };

/** "How we differ": a ready-made tool vs. a solution fitted to the client. */
export function Difference({ dict }: Props) {
  return (
    <section className="section" id="difference">
      <div className="container">
        <div className="section-head section-head--left" data-reveal>
          <p className="eyebrow">{dict.eyebrow}</p>
          <h2 className="h2">{dict.title}</h2>
          <p className="lead">{dict.text}</p>
        </div>

        <div className="diff" data-reveal>
          <div className="diff__row diff__row--head" aria-hidden="true">
            <span />
            <span className="diff__them">{dict.them}</span>
            <span className="diff__us">{dict.us}</span>
          </div>
          {dict.rows.map((r) => (
            <div key={r.topic} className="diff__row">
              <span className="diff__topic">{r.topic}</span>
              <span className="diff__them">
                <span className="diff__label">{dict.them}</span>
                {r.them}
              </span>
              <span className="diff__us">
                <span className="diff__label">{dict.us}</span>
                <Tick className="diff__tick" />
                {r.us}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
