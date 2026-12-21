import React from 'react';
import clsx from 'clsx';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import CodeBlock from '@theme/CodeBlock';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import content from '@site/src/data/content';
import meta from '@site/src/generated/meta.json';
import styles from './index.module.css';

const GITHUB = 'https://github.com/sercontri/nookmesh';

function Icon({name, className}) {
  const url = useBaseUrl(`/img/icons/icono-${name}.svg`);
  return (
    <span
      aria-hidden="true"
      className={clsx(styles.icon, className)}
      style={{WebkitMaskImage: `url(${url})`, maskImage: `url(${url})`}}
    />
  );
}

function SectionHead({kicker, title, lead, center}) {
  return (
    <header className={clsx(styles.sectionHead, center && styles.center)}>
      <p className={styles.kicker}>{kicker}</p>
      <h2 className={styles.sectionTitle}>{title}</h2>
      {lead && <p className={styles.lead}>{lead}</p>}
    </header>
  );
}

function Hero({t}) {
  return (
    <section className={styles.hero}>
      <div className={clsx('container', styles.heroGrid)}>
        <div className={styles.heroText}>
          <p className={styles.eyebrow}>{t.eyebrow}</p>
          <h1 className={styles.heroTitle}>{t.title}</h1>
          <p className={styles.heroLead}>{t.lead}</p>
          <div className={styles.actions}>
            <Link className={clsx(styles.btn, styles.btnPrimary)} to="/docs/getting-started/quickstart">
              {t.primary}
            </Link>
            <Link className={clsx(styles.btn, styles.btnGhost)} href={GITHUB}>
              {t.secondary}
            </Link>
          </div>
          <ul className={styles.stack}>
            {meta.version && (
              <li className={styles.version}>
                {t.version} {meta.version}
              </li>
            )}
            {t.meta.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
        <figure className={styles.heroMap}>
          <img src={useBaseUrl('/img/gurumaps.jpg')} alt={t.caption} width="1800" height="1130" />
          <figcaption>{t.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}

function Features({t}) {
  return (
    <section className={styles.section}>
      <div className="container">
        <SectionHead kicker={t.kicker} title={t.title} />
        <div className={styles.featureGrid}>
          {t.items.map((f) => (
            <article key={f.title} className={styles.feature}>
              <Icon name={f.icon} />
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function How({t}) {
  return (
    <section id="como-funciona" className={clsx(styles.section, styles.alt)}>
      <div className="container">
        <SectionHead kicker={t.kicker} title={t.title} lead={t.lead} />
        <ol className={styles.flow}>
          {t.steps.map((s, i) => (
            <li key={s.name} className={styles.flowStep}>
              <span className={styles.flowIndex}>{String(i + 1).padStart(2, '0')}</span>
              <Icon name={s.icon} />
              <span className={styles.flowRole}>{s.role}</span>
              <strong className={styles.flowName}>{s.name}</strong>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <div className={styles.provisioning}>
          <Icon name="ajustes" />
          <p>{t.provisioning}</p>
        </div>
        <Link className={styles.more} to="/docs/architecture/overview">
          {t.more} →
        </Link>
      </div>
    </section>
  );
}

// Réplica exacta de make_circle_svg() en api/geojson_filter.py del repo nookmesh,
// más la etiqueta de iniciales que pinta el MapCSS (negrita, halo blanco).
const BORDER = {green: 'lime', orange: 'darkorange', red: 'tomato'};
function CircleMarker({rol = 'usuario', stroke = 'green', rumbo = 35, tid = 'SE'}) {
  const fill = rol === 'staff' ? '#5EA8FF' : '#FFD93D';
  return (
    <svg className={styles.marker} viewBox="0 0 64 64" width="56" height="56" aria-hidden="true">
      <circle cx="32" cy="32" r="28" fill="none" stroke={BORDER[stroke] ?? '#9E9E9E'} strokeWidth="6" />
      <circle cx="32" cy="32" r="26" fill={fill} />
      <g transform={`rotate(${rumbo} 32 32)`}>
        <path d="M 26 4 A 28 28 0 0 1 38 4" stroke="black" strokeWidth="6" fill="none" strokeLinecap="round" />
      </g>
      <text x="32" y="38.5" textAnchor="middle" fontSize="17" fontWeight="700" fill="black" stroke="white" strokeWidth="3" paintOrder="stroke" fontFamily="system-ui, sans-serif">
        {tid}
      </text>
    </svg>
  );
}

function MapSection({t}) {
  return (
    <section className={styles.section}>
      <div className={clsx('container', styles.mapGrid)}>
        <div>
          <SectionHead kicker={t.kicker} title={t.title} lead={t.lead} />
          <div className={styles.legendBox}>
            <p className={styles.legendTitle}>{t.statesTitle}</p>
            <ul className={styles.legend}>
              {t.states.map((s) => (
                <li key={s.stroke}>
                  <CircleMarker stroke={s.stroke} />
                  <span>
                    <strong>{s.label}</strong>
                    <small>{s.detail}</small>
                  </span>
                </li>
              ))}
            </ul>
            <p className={styles.legendTitle}>{t.rolesTitle}</p>
            <ul className={clsx(styles.legend, styles.legendRoles)}>
              {t.roles.map((r) => (
                <li key={r.rol}>
                  <CircleMarker rol={r.rol} tid={r.rol === 'staff' ? 'RA' : 'MA'} rumbo={r.rol === 'staff' ? 300 : 120} />
                  <span>
                    <strong>{r.label}</strong>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <p className={styles.small}>{t.hidden}</p>
        </div>
        <figure className={styles.screenshot}>
          <img src={useBaseUrl('/img/gurumaps-detalle.jpg')} alt={t.today} width="1277" height="941" loading="lazy" />
          <figcaption>{t.today}</figcaption>
        </figure>
      </div>
    </section>
  );
}

function Cases({t}) {
  return (
    <section id="casos" className={clsx(styles.section, styles.alt)}>
      <div className="container">
        <SectionHead kicker={t.kicker} title={t.title} lead={t.lead} />
        <div className={styles.caseGrid}>
          {t.items.map((c) => (
            <article key={c.title} className={styles.case}>
              <Icon name={c.icon} />
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Privacy({t}) {
  return (
    <section className={clsx(styles.section, styles.dark)}>
      <div className={clsx('container', styles.privacyGrid)}>
        <SectionHead kicker={t.kicker} title={t.title} lead={t.lead} />
        <ul className={styles.checks}>
          {t.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Install({t}) {
  return (
    <section id="instalacion" className={styles.section}>
      <div className="container">
        <SectionHead kicker={t.kicker} title={t.title} lead={t.lead} />
        <ol className={styles.steps}>
          {t.steps.map((s, i) => (
            <li key={s.title}>
              <span className={styles.stepNum}>{i + 1}</span>
              <div className={styles.stepBody}>
                <h3>{s.title}</h3>
                {s.code ? <CodeBlock language="bash">{s.code}</CodeBlock> : <p>{s.text}</p>}
              </div>
            </li>
          ))}
        </ol>
        <Link className={clsx(styles.btn, styles.btnPrimary)} to="/docs/getting-started/installation">
          {t.cta}
        </Link>
      </div>
    </section>
  );
}

function Roadmap({t}) {
  return (
    <section id="hoja-de-ruta" className={clsx(styles.section, styles.alt)}>
      <div className="container">
        <SectionHead kicker={t.kicker} title={t.title} />
        <div className={styles.roadGrid}>
          <article className={clsx(styles.roadCol, styles.roadToday)}>
            <h3>{t.todayTitle}</h3>
            <ul>
              {t.today.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </article>
          <article className={clsx(styles.roadCol, styles.roadNext)}>
            <h3>
              {t.nextTitle} <span className={styles.badge}>{t.nextBadge}</span>
            </h3>
            <ul>
              {t.next.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </article>
        </div>
        <Link className={styles.more} to="/docs/roadmap/hybrid-location-roadmap">
          {t.more} →
        </Link>
      </div>
    </section>
  );
}

function Support({t}) {
  return (
    <section className={styles.section}>
      <div className={clsx('container', styles.supportBox)}>
        <img className={styles.supportMark} src={useBaseUrl('/img/nookmesh-simbolo-blanco.svg')} alt="" width="64" height="65" />
        <SectionHead kicker={t.kicker} title={t.title} lead={t.lead} center />
        <ul className={styles.ways}>
          {t.ways.map((w) => (
            <li key={w.href}>
              <Link href={w.href}>{w.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function Home() {
  const {i18n} = useDocusaurusContext();
  const t = content[i18n.currentLocale] ?? content.es;
  // Anclas a las que enlaza el menú superior.
  const brokenLinks = useBrokenLinks();
  ['como-funciona', 'casos', 'instalacion', 'hoja-de-ruta'].forEach((id) => brokenLinks.collectAnchor(id));
  return (
    <Layout description={t.meta.description}>
      {/* En la portada, la marca va primero: «NookMesh - descripción». En el resto, «Página - NookMesh». */}
      <Head>
        <title>{`NookMesh - ${t.meta.title}`}</title>
        <meta property="og:title" content={`NookMesh | ${t.meta.title}`} />
      </Head>
      <main className={styles.page}>
        <Hero t={t.hero} />
        <Features t={t.features} />
        <How t={t.how} />
        <MapSection t={t.map} />
        <Cases t={t.cases} />
        <Privacy t={t.privacy} />
        <Install t={t.install} />
        <Roadmap t={t.roadmap} />
        <Support t={t.support} />
      </main>
    </Layout>
  );
}
