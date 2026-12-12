import type { ReactNode } from 'react';
import { BreadcrumbSchema } from './JsonLd';
import { drawPath, getLottery, getTicketText, results, site } from '../data';
import { getLotteryName } from '../lib/i18n';
import type { Result } from '../types';
import copy from '../data/malayalam-results-copy.json';
import holidays from '../data/holidays.json';

const official = 'https://www.lotteryagent.kerala.gov.in/result/public/';
const dateFormat = new Intl.DateTimeFormat('ml-IN', { dateStyle: 'long', timeZone: 'Asia/Kolkata' });
const showDate = (date: string) => dateFormat.format(new Date(date + 'T00:00:00+05:30'));
const tierLabel = (tier: string) => copy.tiers[tier as keyof typeof copy.tiers] ?? tier;

function TicketList({ result }: { result: Result }) {
  return (
    <div className="table-wrap">
      <table className="table">
        <thead><tr><th scope="col">{copy.tier}</th><th scope="col">{copy.number}</th><th scope="col">{copy.amount}</th></tr></thead>
        <tbody>
          {result.prizes.map(prize => (
            <tr key={prize.tier}>
              <th scope="row">{tierLabel(prize.tier)}</th>
              <td>{prize.numbers.map(number => {
                const district = typeof number === 'object' ? number.district : '';
                return district ? `${getTicketText(number)} (${district})` : getTicketText(number);
              }).join(', ') || copy.pending}</td>
              <td>{prize.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function MalayalamResult({ archive, tools }: { archive?: Result; tools?: ReactNode }) {
  const targetDate = new Date(Date.now() + 330 * 60_000 - 86_400_000).toISOString().slice(0, 10);
  const result = archive ?? results
    .filter(row => row.lotterySlug !== 'bumper' && row.drawDate <= targetDate &&
      row.prizes.some(prize => prize.tier === '1st Prize' && prize.numbers.some(number => getTicketText(number))))
    .sort((one, two) => two.drawDate.localeCompare(one.drawDate) || (two.lastUpdated ?? '').localeCompare(one.lastUpdated ?? ''))[0];
  const lottery = result ? getLottery(result.lotterySlug) : undefined;
  const name = lottery ? getLotteryName(lottery.slug, lottery.name, 'ml') : result?.lotterySlug;
  const date = result && showDate(result.drawDate);
  const archivePath = result ? `/ml${drawPath(result)}` : '';
  const heading = archive ? `${name} ${archive.drawCode} ഫലം — ${date}` : copy.heading;
  const first = result?.prizes.find(prize => prize.tier === '1st Prize');
  const firstNumber = first?.numbers.find(number => getTicketText(number));
  const district = typeof firstNumber === 'object' ? firstNumber.district : '';
  const notice = !archive && result && result.drawDate !== targetDate
    ? (Object.hasOwn(holidays.dates, targetDate) ? copy.holiday : copy.fallback)
    : '';
  const status = result?.status === 'verified' ? copy.verified : result?.status === 'live' ? copy.live : copy.pending;
  const pageUrl = archive ? archivePath : '/ml/yesterday-result';

  return (
    <main className="page">
      <BreadcrumbSchema items={[{ name: copy.home, url: `${site.url}/ml` }, { name: archive ? archive.drawCode : copy.yesterday, url: `${site.url}${pageUrl}` }]} />
      <div className="container">
        <div className="hero">
          <h1>{heading}</h1>
          <p>{archive ? `${copy.date}: ${date} · ${status}` : copy.subtitle}</p>
        </div>
        {!result ? <section className="content-card"><p>{copy.noResult}</p><a href="/ml">{copy.today}</a></section> : (
          <>
            <section className="content-card">
              {notice && <p className="notice"><strong>{notice}</strong></p>}
              {!archive && <h2>{name} — {result.drawCode} · {date}</h2>}
              {firstNumber && <p>{copy.first}: <strong>{getTicketText(firstNumber)}</strong>{district ? ` (${district})` : ''}{first?.amount ? ` · ${first.amount}` : ''}</p>}
              {archive && <h2>{copy.full}</h2>}
              <TicketList result={result} />
              {!archive && <p><a href={archivePath}>{copy.full}</a></p>}
            </section>
            <section className="content-card">
              {archive && <><h2>{copy.claim}</h2><p>{copy.claimHelp}</p></>}
              <p><a href={official}>{copy.official}</a></p>
            </section>
            {tools}
          </>
        )}
      </div>
    </main>
  );
}
