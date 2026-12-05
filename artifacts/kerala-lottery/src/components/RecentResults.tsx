import { Link } from 'wouter';
import { drawPath, getFirstPrizeNumber, getRecentResults } from '../data';
import { Badge } from './Badge';
import { useLang, t, getLotteryName, formatMalayalamDrawDate, withLang } from '../lib/i18n';

export function RecentResults() {
  const lang = useLang();
  const recentResults = getRecentResults(8);

  if (!recentResults.length) return null;

  return (
    <section className="section" aria-label={lang === 'ml' ? t(lang, 'homeRecentResults') : 'Recent Kerala Lottery Results'}>
      <div className="section__header">
        <div>
          <h2>{lang === 'ml' ? t(lang, 'homeRecentResults') : 'Recent Results'}</h2>
          <p className="section__subtitle">{lang === 'ml' ? t(lang, 'homeRecentIntro') : 'Archive-ready draw records with status, source, and prize summary.'}</p>
        </div>
      </div>
      <div className="recent-grid">
        {recentResults.map(({ result, lottery }) => (
          <Link className="recent-card" href={lang === 'ml' ? withLang(drawPath(result), lang) : drawPath(result)} key={`${result.lotterySlug}-${result.drawCode}`}>
            <div className="recent-card__top">
              <span>{lang === 'ml' ? getLotteryName(lottery.slug, lottery.name, lang) : lottery.name}</span>
              <Badge status={result.status} />
            </div>
            <strong>{result.drawCode}</strong>
            <p>{lang === 'ml' ? formatMalayalamDrawDate(result.drawDate, result.displayDate) : result.displayDate}</p>
            <div className="recent-card__number">{lang === 'ml' && result.status === 'pending' ? t(lang, 'notPublishedYet') : getFirstPrizeNumber(result)}</div>
            {result.firstPrizeDistrict && <p>{lang === 'ml' ? result.firstPrizeDistrict : `District: ${result.firstPrizeDistrict}`}</p>}
          </Link>
        ))}
      </div>
    </section>
  );
}
