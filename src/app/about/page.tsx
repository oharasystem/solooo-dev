import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink, Award, Code2, Rocket, Heart, Building2 } from 'lucide-react';
import { businessInfo as biz } from '@/data/business';

export const metadata: Metadata = {
  title: 'プロフィール・事業者情報',
  description: '個人事業主 solooo（代表：大原 朋也）の事業者情報および開発者プロフィール。モバイルアプリケーション・Webサービスの企画・開発・運営、ソフトウェア受託開発を行っています。',
};

const techStack = [
  'Next.js',
  'Hono',
  'Cloudflare Pages',
  'Cloudflare Workers',
  'Cloudflare D1',
  'Cloudflare R2',
  'Cloudflare AI',
  'Cloudflare Queues',
  'Drizzle ORM',
  'Zod',
  'TypeScript',
  'TailwindCSS',
  'React 19',
];

const businessRows = [
  { label: '屋号（組織名）', value: biz.tradeName },
  { label: '代表者氏名', value: biz.representative },
  { label: '事業形態', value: biz.businessType },
  {
    label: '所在地',
    value: (
      <div className="space-y-1">
        <p>{biz.addressJa}</p>
        <p className="text-xs text-slate-500">{biz.addressEn}</p>
      </div>
    ),
  },
  {
    label: '電話番号',
    value: (
      <a href={`tel:${biz.phoneIntl}`} className="hover:text-blue-600 transition-colors">
        {biz.phoneDisplay}
      </a>
    ),
  },
  {
    label: 'メールアドレス',
    value: (
      <a href={`mailto:${biz.email}`} className="text-blue-600 hover:underline">
        {biz.email}
      </a>
    ),
  },
  { label: '事業内容', value: biz.businessDescription },
];

const certifications = [
  'ITパスポート',
  '基本情報技術者',
  '応用情報技術者',
  'データベーススペシャリスト',
  'ネットワークスペシャリスト',
  '情報処理安全確保支援士（合格）',
];

const experiencedTech = [
  'Next.js',
  'React',
  'Java',
  'C#',
  'PHP (Laravel / CodeIgniter / Zend)',
  'Python',
  'JavaScript (jQuery)',
  'AWS',
];

export default function AboutPage() {
  return (
    <div className="container mx-auto max-w-3xl py-12 space-y-20">
      {/* Hero Section */}
      <section className="text-center space-y-4">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Go Solo. Make Waves.</h1>
        <p className="text-xl text-slate-600 font-medium">{biz.tradeName} / solooo.dev</p>
      </section>

      {/* Story Section */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-slate-900 border-b border-slate-100 pb-2">
          <Rocket className="w-6 h-6 text-blue-600" />
          <h2 className="text-2xl font-bold">モバイルアプリ・Webサービスを手掛けるソフトウェア開発拠点</h2>
        </div>
        <div className="text-gray-700 leading-relaxed space-y-4">
          <p>
            26歳で飲食業界からITエンジニアへ転身。SES、受託開発（GIS）、教育系B2Cサービスのフルスタックエンジニアとして、設計から開発、インフラ構築、リーダー業務まで幅広く経験を積んできました。
          </p>
          <p>
            現在は個人事業主（屋号：{biz.tradeName}）として、モバイルアプリケーションおよびWebサービスの企画・開発・運営、ならびにソフトウェア受託開発事業を展開しています。
            小さく迅速に検証しながら、長く使い続けられる「資産」としてのプロダクトづくりに取り組んでいます。
          </p>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-slate-900 border-b border-slate-100 pb-2">
          <Code2 className="w-6 h-6 text-indigo-600" />
          <h2 className="text-2xl font-bold">開発のこだわりと技術スタック</h2>
        </div>
        <div className="text-gray-700 leading-relaxed space-y-4">
          <p>
            個人開発においては、単にコードを書くのではなく<span className="font-bold">「ビジネス的な働き方」</span>と<span className="font-bold">「資産としてのモノづくり」</span>を重視しています。
            AI技術を最大限に活用し、圧倒的な低コストで最高のパフォーマンスを発揮すること。そして、シンプルで使いやすいプロダクトを最短距離で届けることにこだわっています。
          </p>
          <div className="flex flex-wrap gap-2 mt-4">
            {techStack.map((tech) => (
              <span key={tech} className="px-3 py-1 bg-slate-50 text-slate-700 border border-slate-200 rounded-full text-sm font-medium">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Tech Backbone Section */}
      <section className="space-y-8">
        <div className="flex items-center gap-2 text-slate-900 border-b border-slate-100 pb-2">
          <Award className="w-6 h-6 text-amber-500" />
          <h2 className="text-2xl font-bold">技術的バックボーン</h2>
        </div>
        
        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">保有資格</h3>
            <div className="flex flex-wrap gap-3">
              {certifications.map((cert) => (
                <div key={cert} className="px-4 py-2 bg-amber-50 text-amber-800 border border-amber-200 rounded-full text-sm font-bold shadow-sm flex items-center gap-2">
                  <Award className="w-3.5 h-3.5" />
                  {cert}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">経験言語・フレームワーク</h3>
            <div className="flex flex-wrap gap-2">
              {experiencedTech.map((tech) => (
                <span key={tech} className="px-3 py-1 bg-white text-slate-600 border border-slate-200 rounded-md text-sm font-medium">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* External Links Section */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-slate-900 border-b border-slate-100 pb-2">
          <ExternalLink className="w-6 h-6 text-slate-600" />
          <h2 className="text-2xl font-bold">外部リンク</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <a
            href="https://x.com/solooo_dev"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-6 py-4 bg-white border border-slate-200 rounded-lg hover:border-slate-900 hover:text-slate-900 transition-all group shadow-sm hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <Image src="/x_logo.svg" alt="X" width={20} height={20} />
              <span className="font-bold text-sm">X</span>
            </div>
            <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
          <a
            href="https://github.com/oharasystem"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-6 py-4 bg-white border border-slate-200 rounded-lg hover:border-slate-900 hover:text-slate-900 transition-all group shadow-sm hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor">
                <path fillRule="evenodd" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"></path>
              </svg>
              <span className="font-bold text-sm">GitHub</span>
            </div>
            <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
          <a
            href="https://qiita.com/solooo_dev"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-6 py-4 bg-white border border-slate-200 rounded-lg hover:border-[#55C500] hover:text-[#55C500] transition-all group shadow-sm hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <Image src="/qiita.png" alt="Qiita" width={20} height={20} className="rounded-sm" />
              <span className="font-bold text-sm">Qiita</span>
            </div>
            <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
        </div>
      </section>

      {/* Business Info Section */}
      <section id="business-info" className="space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
          <div className="flex items-center gap-2 text-slate-900">
            <Building2 className="w-6 h-6 text-slate-600" />
            <h2 className="text-2xl font-bold">事業者情報</h2>
          </div>
          <Link href="/legal" className="text-sm font-medium text-blue-600 hover:underline">
            特定商取引法に基づく表記 →
          </Link>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm">
          <dl className="divide-y divide-slate-200">
            {businessRows.map((item) => (
              <div key={item.label} className="grid grid-cols-1 sm:grid-cols-3 gap-4 px-6 py-4 hover:bg-slate-50 transition-colors">
                <dt className="text-sm font-semibold text-slate-900">{item.label}</dt>
                <dd className="text-sm text-slate-600 sm:col-span-2">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg">
          <Heart className="w-5 h-5 text-red-400 mt-1 flex-shrink-0" />
          <p className="text-sm text-slate-600 leading-relaxed">
            プライベートでは、妻と二人の子供と過ごす時間を何よりも大切にしています。一人の時間はサウナでリフレッシュしたり、お酒を片手に映画やYouTubeを観て、次のプロダクトのインスピレーションを得ています。
          </p>
        </div>
      </section>
    </div>
  );
}
