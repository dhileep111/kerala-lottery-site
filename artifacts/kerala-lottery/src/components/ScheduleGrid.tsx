import { Link } from 'wouter';
import { lotteries } from '../data';
import { useLang, t, getLotteryName, withLang } from '../lib/i18n';

export function ScheduleGrid({ malayalamHome = false }: { malayalamHome?: boolean }) {
  const lang = useLang();
  const homeMl = malayalamHome && lang === 'ml';
  return (
    <div className="grid">
      {lotteries.map((lottery) => (
        <Link key={lottery.slug} href={homeMl ? withLang(`/results/${lottery.slug}`, lang) : `/results/${lottery.slug}`} className="schedule-card">
          <div className="schedule-card__name">{homeMl ? getLotteryName(lottery.slug, lottery.name, lang) : lottery.name}</div>
          <span className="schedule-card__code">{lottery.code}</span>
          <p>{homeMl ? (lottery.isBumper ? t(lang, 'scheduleSpecialDraw') : new Intl.DateTimeFormat('ml-IN', { weekday: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(2023, 0, 1 + lottery.drawDayIndex)))) : lottery.drawDay}</p>
          <p>{homeMl ? `${t(lang, 'homeAfternoon')} ${lottery.drawTime.replace(' PM', '')}` : lottery.drawTime}</p>
        </Link>
      ))}
    </div>
  );
}
