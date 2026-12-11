import { useLang, t } from '../lib/i18n';
import prizeClaimForms from '../data/prize-claim-forms.json';

export default function DownloadFormsPage() {
  const lang = useLang();
  if (lang === 'en') {
    return (
      <main className="page">
        <div className="container">
          <div className="hero">
            <h1>Download Kerala Lottery Forms</h1>
            <p>Official Kerala State Lotteries PDFs for prize claim applications.</p>
          </div>
          <section className="content-card">
            <h2>Official claim forms</h2>
            <ul>
              {prizeClaimForms.forms.map(form => (
                <li key={form.url}><a href={form.url}>{form.label}</a> — {form.purpose}</li>
              ))}
            </ul>
          </section>
          <section className="content-card">
            <h2>Before you submit</h2>
            <ul>{prizeClaimForms.checklist.map(item => <li key={item}>{item}</li>)}</ul>
            <p><a href="/lottery-offices">Find lottery office contacts</a></p>
          </section>
        </div>
      </main>
    );
  }
  return (
    <main className="page"><div className="container">
      <div className="hero"><h1>{t(lang, 'dfH1')}</h1><p>{t(lang, 'dfSubtitle')}</p></div>
      <section className="content-card"><h2>{t(lang, 'dfCommonDocs')}</h2><ul><li>Original winning lottery ticket signed by the claimant.</li><li>Valid ID proof such as Aadhaar or other accepted identification.</li><li>PAN card where required for tax processing.</li><li>Passport-size photographs.</li><li>Bank account proof or cancelled cheque.</li><li>Completed official prize claim form.</li></ul></section>
      <section className="content-card"><h2>{t(lang, 'dfOfficialLinks')}</h2><p>Add official Kerala Lottery form links here after verifying them from the official department website. Do not link to unverified third-party downloads.</p></section>
      <section className="content-card"><h2>{t(lang, 'dfImportant')}</h2><p>Rules and forms can change. Always confirm the latest requirements with official Kerala Lottery offices before submitting claims.</p></section>
    </div></main>
  );
}
