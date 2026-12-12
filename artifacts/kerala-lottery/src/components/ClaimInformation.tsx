import claimInformation from '../data/claim-information.json';

export default function ClaimInformation({ page }: { page: keyof typeof claimInformation }) {
  const copy = claimInformation[page];

  return (
    <main className="page">
      <div className="container">
        <div className="hero"><h1>{copy.h1}</h1><p>{copy.intro}</p></div>
        <section className="content-card">
          <h2>{copy.section}</h2>
          {page === 'guide'
            ? <ol>{copy.items.map(item => <li key={item}>{item}</li>)}</ol>
            : <ul>{copy.items.map(item => <li key={item}>{item}</li>)}</ul>}
        </section>
        <section className="content-card">
          <h2>Sources and next steps</h2>
          <ul>{copy.links.map(link => <li key={link.url}><a href={link.url}>{link.label}</a></li>)}</ul>
        </section>
      </div>
    </main>
  );
}
