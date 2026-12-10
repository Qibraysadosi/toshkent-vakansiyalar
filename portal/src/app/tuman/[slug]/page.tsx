import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DISTRICTS, districtBySlug } from '@/lib/districts';
import { getDistrictCounts, getLatestPostedDate, searchVacancies } from '@/lib/queries';
import { getScript } from '@/lib/script';
import { formatNumber } from '@/lib/format';
import { VacancyCard } from '@/components/VacancyCard';

/*
 * Sahifa har so'rovda server tomonda render qilinadi: layout cookie o'qiydi
 * (alifbo/mavzu), shuning uchun `revalidate`/`generateStaticParams` baribir
 * ishlamas edi — faqat build'ni bazaga bog'lab qo'yardi. Oshkora dinamik.
 */
export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const d = districtBySlug(slug);
  if (!d) return { title: 'Topilmadi' };
  return {
    title: `${d.lat} tumani vakansiyalari`,
    description: `${d.lat} tumanidagi bo'sh ish o'rinlari: maosh, korxona va telefon ma'lumotlari bilan.`,
    alternates: { canonical: `/tuman/${d.slug}` },
  };
}

export default async function DistrictPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = districtBySlug(slug);
  if (!d) notFound();

  const script = await getScript();
  const cyr = script === 'cyr';

  const [result, counts, newSince] = await Promise.all([
    searchVacancies({ districts: [d.db], perPage: 20, sort: 'yangi' }),
    getDistrictCounts(),
    getLatestPostedDate(),
  ]);
  const stat = counts.find((c) => c.district === d.db);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <nav className="text-xs text-tosh">
        <Link href="/" className="hover:text-chinni">
          {cyr ? 'Бош саҳифа' : 'Bosh sahifa'}
        </Link>
        {' / '}
        <span>{cyr ? d.cyr : d.lat}</span>
      </nav>

      <h1 className="mt-3 font-display text-xl font-600 sm:text-2xl">
        {cyr ? `${d.cyr} тумани вакансиялари` : `${d.lat} tumani vakansiyalari`}
      </h1>

      <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
        <div className="flex flex-col-reverse">
          <dt className="text-xs text-tosh">{cyr ? 'иш ўрни' : "ish o'rni"}</dt>
          <dd className="raqam text-lg text-chinni">{formatNumber(stat?.positions ?? 0)}</dd>
        </div>
        <div className="flex flex-col-reverse">
          <dt className="text-xs text-tosh">{cyr ? 'эълон' : "e'lon"}</dt>
          <dd className="raqam text-lg">{formatNumber(stat?.vacancies ?? 0)}</dd>
        </div>
        {stat?.avgSalary && (
          <div className="flex flex-col-reverse">
            <dt className="text-xs text-tosh">{cyr ? 'ўртача маош' : "o'rtacha maosh"}</dt>
            <dd className="raqam text-lg">{formatNumber(stat.avgSalary)}</dd>
          </div>
        )}
      </dl>

      <ul className="stagger mt-8 grid gap-3">
        {result.rows.map((v) => (
          <li key={v.id}>
            <VacancyCard v={v} script={script} newSince={newSince} heading="h2" />
          </li>
        ))}
      </ul>

      {result.total > result.rows.length && (
        <Link
          href={`/vakansiyalar?tuman=${d.slug}`}
          className="mt-8 inline-block rounded-karta bg-chinni px-5 py-2.5 text-sm text-chinni-ustida transition-colors hover:bg-chinni-toq"
        >
          {cyr ? 'Барчасини кўриш' : "Barchasini ko'rish"} ({formatNumber(result.total)})
        </Link>
      )}

      <section className="mt-14 border-t border-chiziq pt-8">
        <h2 className="mb-4 text-xs font-600 uppercase tracking-wide text-tosh">
          {cyr ? 'Бошқа туманлар' : 'Boshqa tumanlar'}
        </h2>
        <ul className="flex flex-wrap gap-2">
          {DISTRICTS.filter((x) => x.slug !== d.slug).map((x) => (
            <li key={x.slug}>
              <Link
                href={`/tuman/${x.slug}`}
                className="inline-block rounded-full border border-chiziq bg-yuza px-3.5 py-1.5 text-xs transition-colors hover:border-chinni hover:text-chinni"
              >
                {cyr ? x.cyr : x.lat}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
