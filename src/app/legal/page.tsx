import type { Metadata } from 'next';
import Link from 'next/link';
import { businessInfo } from '@/data/business';

export const metadata: Metadata = {
  title: '特定商取引法に基づく表記',
  description: 'solooo（solooo.dev）の特定商取引法に基づく表記および事業者情報。',
};

const legalItems = [
  { label: '事業者名（屋号）', value: businessInfo.tradeName },
  { label: '運営統括責任者（代表者）', value: businessInfo.representative },
  { label: '事業形態', value: businessInfo.businessType },
  {
    label: '所在地',
    value: (
      <div className="space-y-1">
        <p>{businessInfo.addressJa}</p>
        <p className="text-xs text-slate-500">{businessInfo.addressEn}</p>
      </div>
    ),
  },
  {
    label: '電話番号',
    value: (
      <div className="space-y-1">
        <p>
          <a href={`tel:${businessInfo.phoneIntl}`} className="hover:text-blue-600 transition-colors">
            {businessInfo.phoneDisplay}
          </a>
        </p>
        <p className="text-xs text-slate-500">
          ※お問い合わせは原則としてメールまたはお問い合わせフォームよりご連絡ください。
        </p>
      </div>
    ),
  },
  {
    label: 'メールアドレス',
    value: (
      <a href={`mailto:${businessInfo.email}`} className="text-blue-600 hover:underline">
        {businessInfo.email}
      </a>
    ),
  },
  {
    label: 'ホームページURL',
    value: (
      <Link href="/" className="text-blue-600 hover:underline">
        {businessInfo.websiteUrl}
      </Link>
    ),
  },
  { label: '事業内容', value: businessInfo.businessDescription },
  {
    label: '販売価格',
    value: '現在、有料で提供しているアプリ・サービスはありません。今後有料で提供する場合は、各アプリ・サービスの購入画面、または App Store・Google Play 等の各ストアページに表示された価格（消費税込）とします。',
  },
  {
    label: '商品代金以外の必要料金',
    value: 'アプリのダウンロードやサービスのご利用にかかるインターネット接続料金、通信料等はお客様のご負担となります。',
  },
  {
    label: '支払方法および支払時期',
    value: 'App Store（Apple）、Google Play（Google）、クレジットカード決済その他各プラットフォームが定める決済方法および支払時期に準じます。',
  },
  {
    label: '引渡時期（サービス提供時期）',
    value: '決済手続き完了後、即時ご利用いただけます。',
  },
  {
    label: '返品・キャンセルについて',
    value: 'デジタルコンテンツおよびソフトウェアの性質上、購入手続き完了後の返品・交換・キャンセルはお受けできません。ただし、各アプリストア（App Store / Google Play）の規定に基づく返金手続きがある場合は、各ストアの規約に準じます。',
  },
  {
    label: '動作環境',
    value: '各アプリ・サービスの配布ページまたは案内ページに記載の対応OS・ブラウザ環境をご確認ください。',
  },
];

export default function LegalPage() {
  return (
    <div className="container mx-auto max-w-3xl py-12 md:py-24 space-y-10">
      <section className="space-y-4">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900">特定商取引法に基づく表記</h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          {businessInfo.tradeName}（{businessInfo.websiteUrl}）が提供するモバイルアプリケーションおよびWebサービスに関する特定商取引法に基づく表記は、以下のとおりです。
        </p>
      </section>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
        <dl className="divide-y divide-slate-200">
          {legalItems.map((item) => (
            <div
              key={item.label}
              className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 px-6 py-4 hover:bg-slate-50/60 transition-colors"
            >
              <dt className="text-sm font-semibold text-slate-900">{item.label}</dt>
              <dd className="text-sm text-slate-700 sm:col-span-2 leading-relaxed">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <p className="text-sm text-gray-500 pt-4 text-right">
        最終更新日：2026年12月7日
      </p>
    </div>
  );
}
