import { Badge } from './Badge';
import { getFirstPrizeNumber, displaySource } from '../data';
import type { Lottery, Result } from '../types';
import { useLang, t, getLotteryName, formatMalayalamDrawDate } from '../lib/i18n';

export function ResultCard({ lottery, result, malayalamHome = false }: { lottery: Lottery; result: Result; malayalamHome?: boolean }) {
  const lang = useLang();
  const homeMl = malayalamHome && lang === 'ml';
  const firstPrizeNumber = getFirstPrizeNumber(result);
  const isPending = result.status === 'pending' || firstPrizeNumber === 'PENDING';
  // lottery.firstPrizeAmount is a static field, correct for regular daily
  // lotteries (always ₹1 Crore) but wrong for bumper draws — each bumper
  // edition's actual 1st prize varies (₹12cr/₹30cr/etc.) and is only known
  // per-draw, from the result's own prize table.
  const firstPrizeAmount = result.prizes.find((p) => p.tier === '1st Prize')?.amount || lottery.firstPrizeAmount;

  return (
    <article className={`card result-card result-card--${result.status}`}>
      <div className="result-card__head">
        <div>
          <div className="eyebrow">{t(lang, homeMl ? 'homeLatestResult' : 'todaysDraw')}</div>
          <div className="result-card__name">{homeMl ? getLotteryName(lottery.slug, lottery.name, lang) : lottery.name} {result.drawCode}</div>
          <div className="meta"><span>{homeMl ? formatMalayalamDrawDate(result.drawDate, result.displayDate) : result.displayDate}</span><span>{homeMl ? `${t(lang, 'homeAfternoon')} ${lottery.drawTime.replace(' PM', '')}` : lottery.drawTime}</span>{!homeMl && <span>{displaySource(result.sourceName)}</span>}</div>
        </div>
        <Badge status={result.status} />
      </div>
      <div className="result-card__body">
        <div className="prize-main">
          <div className="prize-main__label">{t(lang, 'firstPrize')}</div>
          <div className="prize-main__amount">{firstPrizeAmount}</div>
          {isPending ? (
            <div className="pending-panel">
              <span className="pending-panel__dot" aria-hidden="true" />
              <div>
                <strong>{homeMl ? t(lang, 'notPublishedYet') : 'Awaiting official result'}</strong>
                <p>{homeMl ? t(lang, 'homeNoResultYet') : 'Winning number will appear here after verification.'}</p>
              </div>
            </div>
          ) : (
            <div className="prize-number">{firstPrizeNumber}</div>
          )}
        </div>
        <div className="info-box">
          <span className="info-box__label">{t(lang, 'verificationStatus')}</span>
          <strong>{isPending ? t(lang, 'notPublishedYet') : result.status === 'verified' ? t(lang, 'verifiedResult') : t(lang, 'liveUpdate')}</strong>
          <p>{result.status === 'verified'
            ? (homeMl ? t(lang, 'homeVerifiedNote') : 'This result is marked verified. Still cross-check with the official Kerala Lottery publication before making a prize claim.')
            : (homeMl ? t(lang, result.status === 'pending' ? 'homeNoResultYet' : 'homeLiveNote') : 'We keep pending, live, and verified states separate so template data is never shown as an official winning number.')}</p>
        </div>
      </div>
    </article>
  );
}
