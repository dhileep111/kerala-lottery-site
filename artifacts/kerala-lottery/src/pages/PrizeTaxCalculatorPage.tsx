import taxCopy from '../data/prize-tax-copy.json';
import { BreadcrumbSchema } from '../components/JsonLd';
import { site } from '../data';
import { useLang, withLang } from '../lib/i18n';

export default function PrizeTaxCalculatorPage() {
  const lang = useLang();
  const copy = taxCopy.copy[lang];
  const pageUrl = site.url + withLang('/prize-tax-calculator', lang);

  return (
    <main className="page">
      <BreadcrumbSchema items={[{ name: 'Home', url: site.url + withLang('/', lang) }, { name: copy.title, url: pageUrl }]} />
      <div className="container" style={{ maxWidth: 720 }}>
        <div className="hero">
          <h1>{copy.title}</h1>
          <p>{copy.intro}</p>
          <p className="notice"><strong>{copy.notice}</strong></p>
        </div>
        <section className="content-card">
          <h2>{copy.taxHeading}</h2>
          <p>{copy.withholding}</p>
          <p>{copy.finalTax}</p>
        </section>
        <section className="content-card">
          <h2>{copy.claimHeading}</h2>
          <p>{copy.claim}</p>
        </section>
        <section className="content-card">
          <h2>{copy.sourcesHeading}</h2>
          <ul>{taxCopy.links.map(link => <li key={link.url}><a href={link.url}>{link.label}</a></li>)}</ul>
        </section>
      </div>
    </main>
  );
}
