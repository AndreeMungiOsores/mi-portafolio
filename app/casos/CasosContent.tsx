"use client";

import { useLanguage } from "../i18n";
import { cases } from "../lib/cases";
import { CaseCard } from "../components/CaseCard";
import { CtaBand } from "../components/CtaBand";
import { Cubo, WaButton } from "../components/ui";

export function CasosContent() {
  const { t } = useLanguage();
  const c = t.cases;

  return (
    <>
      <section className="page-head">
        <div className="shell">
          <div className="mono b">{c.index}</div>
          <h1>
            {c.h1[0]}
            <br />
            <em>{c.h1[1]}</em>
          </h1>
          <p className="lead">{c.lead}</p>
        </div>
      </section>

      <div className="shell">
        <div className="grid3 cases-grid">
          {cases.map((study) => (
            <CaseCard study={study} key={study.slug} />
          ))}
          <article className="card next9">
            <Cubo pose="pensando" className="next9-cubo" />
            <div className="mono b">{c.nextCardTag}</div>
            <h3>{c.nextCardTitle}</h3>
            <WaButton>{c.nextCardBtn}</WaButton>
          </article>
        </div>
      </div>

      <CtaBand kicker={c.ctaKicker} pre={c.ctaH2Pre} em={c.ctaH2Em} pose="check" label={t.common.whatsapp} />
    </>
  );
}
