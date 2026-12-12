import { BreadcrumbSchema } from '../components/JsonLd';
import { site } from '../data';
import archive from '../data/november-2026-archive.json';

const formatDate = new Intl.DateTimeFormat('en-IN', { dateStyle: 'long', timeZone: 'Asia/Kolkata' });

export default function NovemberArchivePage() {
  return (
    <main className="page">
      <div className="container">
        <BreadcrumbSchema items={[
          { name: 'Home', url: `${site.url}/` },
          { name: 'Results chart', url: `${site.url}/chart` },
          { name: archive.month, url: `${site.url}${archive.path}` },
        ]} />
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a><span aria-hidden="true"> › </span>
          <a href="/chart">Results chart</a><span aria-hidden="true"> › </span>
          <span aria-current="page">{archive.month}</span>
        </nav>
        <header className="hero"><h1>{archive.heading}</h1><p>{archive.intro}</p></header>
        <nav aria-label="Archive month">
          <a href="/chart">All draw dates</a>{' · '}
          <a href="#draws" aria-current="page">{archive.month} draws</a>
        </nav>
        <p><a href={archive.source}>Verify the draw dates and results in the official LOTIS index</a>.</p>
        <section className="content-card" aria-labelledby="draws">
          <h2 id="draws">{archive.month} draw list</h2>
          <div className="table-wrap">
            <table className="table">
              <caption>Draws listed by date and draw code</caption>
              <thead><tr><th scope="col">Draw date</th><th scope="col">Lottery</th><th scope="col">Draw result</th></tr></thead>
              <tbody>
                {archive.draws.map(draw => (
                  <tr key={draw.code}>
                    <td><time dateTime={draw.date}>{formatDate.format(new Date(draw.date + 'T00:00:00+05:30'))}</time></td>
                    <td>{draw.name}</td>
                    <td><a href={draw.path} aria-label={`${draw.name} ${draw.code} result`}>{draw.code}</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
