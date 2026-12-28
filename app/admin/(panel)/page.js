import Link from 'next/link';
import { getAllProjects } from '@/lib/content';
import { getStats, sumEvent } from '@/lib/stats';
import ViewsChart from '@/components/admin/ViewsChart';

const PAGES = [['home', 'Home'], ['work', 'Work'], ['showcase', 'Showcase'], ['about', 'About']];
const card = 'bg-white rounded-2xl border border-gray-200';

function Tile({ label, value, sub }) {
  return (
    <div className={`${card} p-5`}>
      <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500">{label}</p>
      <p className="text-3xl font-medium mt-2 tabular-nums">{value.toLocaleString()}</p>
      {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
    </div>
  );
}

export default async function Dashboard() {
  const [{ totals, perDay }, projects] = await Promise.all([getStats(30), getAllProjects()]);
  const daily = perDay.map((d) => ({ date: d.date, value: sumEvent(d.counts, 'view') }));
  const last30 = (event) => perDay.reduce((n, d) => n + sumEvent(d.counts, event), 0);
  const today = daily[daily.length - 1].value;
  const views30 = daily.reduce((n, d) => n + d.value, 0);

  const rows = projects.map((p) => ({
    p,
    views: totals[`view:case/${p.slug}`] || 0,
    clicks: totals[`click:${p.slug}`] || 0,
    live: totals[`live:${p.slug}`] || 0,
    unlock: totals[`unlock:${p.slug}`] || 0,
    fail: totals[`unlock_fail:${p.slug}`] || 0,
  })).sort((a, b) => b.views + b.clicks - (a.views + a.clicks));

  const showcase = Object.entries(totals).filter(([k]) => k.startsWith('click:showcase-')).sort((a, b) => b[1] - a[1]);
  const contact = [['Email', 'contact:email'], ['LinkedIn', 'contact:linkedin'], ['Behance', 'contact:behance'],
    ['Resume (desktop)', 'resume:nav'], ['Resume (mobile)', 'resume:nav-mobile']];

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-serif italic text-3xl text-brand-navy">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-2">Visits and clicks on your portfolio. Your own visits while logged in aren’t counted.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Tile label="Page views today" value={today} />
        <Tile label="Page views · 30 days" value={views30} sub={`${sumEvent(totals, 'view').toLocaleString()} all time`} />
        <Tile label="Case study clicks · 30 days" value={last30('click')} sub={`${last30('unlock')} password unlocks`} />
        <Tile label="Resume & contact · 30 days" value={last30('resume') + last30('contact')} sub={`${last30('live')} live-site clicks`} />
      </div>

      <section className={`${card} p-6 mb-6`}>
        <h2 className="font-semibold mb-6">Page views per day <span className="text-gray-400 font-normal text-sm">· last 30 days</span></h2>
        <ViewsChart data={daily} />
      </section>

      <div className="grid xl:grid-cols-3 gap-6 items-start">
      <section className={`${card} overflow-hidden xl:col-span-2`}>
        <h2 className="font-semibold px-6 pt-5 pb-3">Projects <span className="text-gray-400 font-normal text-sm">· all time</span></h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-[11px] uppercase tracking-wider text-gray-500 border-y border-gray-100 bg-gray-50/60">
              <tr>
                <th className="text-left font-semibold px-6 py-2.5">Project</th>
                <th className="text-right font-semibold px-3 py-2.5">Card clicks</th>
                <th className="text-right font-semibold px-3 py-2.5">Page views</th>
                <th className="text-right font-semibold px-3 py-2.5">Live clicks</th>
                <th className="text-right font-semibold px-6 py-2.5">Unlocks (wrong)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 tabular-nums">
              {rows.map(({ p, views, clicks, live, unlock, fail }) => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="px-6 py-2.5">
                    <Link href={`/admin/projects/${p.id}`} className="hover:underline">{p.title}</Link>
                    {p.passwordHash && <span className="ml-1.5" title="Password protected">🔒</span>}
                  </td>
                  <td className="text-right px-3">{clicks}</td>
                  <td className="text-right px-3">{views}</td>
                  <td className="text-right px-3">{live}</td>
                  <td className="text-right px-6">{p.passwordHash ? <>{unlock} <span className="text-gray-400">({fail})</span></> : <span className="text-gray-300">—</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="grid md:grid-cols-3 xl:grid-cols-1 gap-6">
        <section className={`${card} p-6`}>
          <h2 className="font-semibold mb-4">Pages</h2>
          <ul className="text-sm divide-y divide-gray-100 tabular-nums">
            {PAGES.map(([k, l]) => (
              <li key={k} className="flex justify-between py-2"><span>{l}</span><span>{(totals[`view:${k}`] || 0).toLocaleString()}</span></li>
            ))}
          </ul>
        </section>
        <section className={`${card} p-6`}>
          <h2 className="font-semibold mb-4">Resume & contact</h2>
          <ul className="text-sm divide-y divide-gray-100 tabular-nums">
            {contact.map(([l, k]) => (
              <li key={k} className="flex justify-between py-2"><span>{l}</span><span>{(totals[k] || 0).toLocaleString()}</span></li>
            ))}
          </ul>
        </section>
        <section className={`${card} p-6`}>
          <h2 className="font-semibold mb-4">Showcase clicks</h2>
          <ul className="text-sm divide-y divide-gray-100 tabular-nums">
            {showcase.length ? showcase.map(([k, v]) => (
              <li key={k} className="flex justify-between py-2 gap-3"><span className="truncate">{k.replace('click:showcase-', '').replace(/-/g, ' ')}</span><span>{v}</span></li>
            )) : <li className="py-2 text-gray-400">No clicks yet</li>}
          </ul>
        </section>
      </div>
      </div>
    </div>
  );
}
