import claimInformation from '../data/claim-information.json';
import localized from '../data/localized-claim-information.json';
import { useLang, withLang } from '../lib/i18n';

export default function ClaimInformation({ page }: { page: keyof typeof claimInformation }) {
  const lang = useLang();
  const locale = lang === 'en' ? null : localized.locales[lang];
  const copy = locale ? locale[page] : claimInformation[page];
  const heading = locale ? locale[page].title : claimInformation[page].h1;
  const links = locale
    ? (localized.links[page] as (keyof typeof localized.sources)[]).map(key => {
        const url = localized.sources[key];
        return { label: locale.sourceLabels[key], url: url.startsWith('/') ? withLang(url, lang) : url };
      })
    : claimInformation[page].links;

  return (
    <main className="page">
      <div className="container">
        <div className="hero"><h1>{heading}</h1><p>{copy.intro}</p></div>
        <section className="content-card">
          <h2>{copy.section}</h2>
          {page === 'guide'
            ? <ol>{copy.items.map(item => <li key={item}>{item}</li>)}</ol>
            : <ul>{copy.items.map(item => <li key={item}>{item}</li>)}</ul>}
        </section>
        <section className="content-card">
          <h2>{locale?.sourcesHeading ?? 'Sources and next steps'}</h2>
          <ul>{links.map(link => <li key={link.url}><a href={link.url}>{link.label}</a></li>)}</ul>
        </section>
      </div>
    </main>
  );
}
