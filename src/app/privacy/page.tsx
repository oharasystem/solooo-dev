import type { Metadata } from 'next';
import Link from 'next/link';
import { businessInfo } from '@/data/business';

export const metadata: Metadata = {
  title: 'プライバシーポリシー',
  description: 'solooo（solooo.dev）が提供するWebサイト・モバイルアプリケーション・各種サービスのプライバシーポリシー',
};

export default function PrivacyPage() {
  return (
    <div className="container mx-auto max-w-2xl py-12 md:py-24">
      <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">プライバシーポリシー</h1>
      <div className="space-y-10 text-gray-700 leading-relaxed">
        <p>
          {businessInfo.tradeName}（以下「当事業者」といいます）は、当サイト（{businessInfo.websiteUrl}）および当事業者が企画・開発・運営するモバイルアプリケーション・Webサービス（以下、総称して「当サービス」といいます）におけるユーザーの個人情報の取扱いについて、以下のとおりプライバシーポリシーを定めます。
        </p>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b border-gray-100">1. 個人情報の取得および利用目的</h2>
          <p>
            当サービスでは、お問い合わせやアカウント登録等の際に、お名前・メールアドレス等の個人情報をご入力いただく場合がございます。
            <br />
            取得した個人情報は、当サービスの提供・運営、お問い合わせに対する回答、不具合対応、重要なお知らせのご連絡にのみ利用し、これらの目的以外では利用いたしません。
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b border-gray-100">2. 広告の配信について</h2>
          <p>
            当サービスでは、Google AdSense / Google AdMob 等の第三者配信事業者が Cookie（クッキー）や広告ID（IDFA / AAID）を使用して、ユーザーが当サービスや他のサイト・アプリにアクセスした際の情報に基づいて広告を配信する場合があります。
            <br />
            Googleが広告Cookieや広告IDを使用することにより、ユーザーが当サービスや他のサイト・アプリにアクセスした際の情報に基づいて、Googleやそのパートナーが適切な広告をユーザーに表示できます。
            <br />
            ユーザーは、
            <a href="https://adssettings.google.com/authenticated" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              広告設定
            </a>
            や端末のプライバシー設定でパーソナライズ広告を無効にできます（または、
            <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              www.aboutads.info
            </a>
            にアクセスして、パーソナライズ広告に使われる第三者配信事業者のCookieを無効にできます）。
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b border-gray-100">3. アクセス解析ツールおよびアプリ利用情報について</h2>
          <p>
            当サービスでは、利用状況の把握および品質向上のために Google Analytics や Firebase 等の解析ツールを利用する場合があります。
            <br />
            これらはデータの収集のために Cookie や端末識別子等を使用しますが、収集されるデータは匿名であり、個人を特定するものではありません。
            <br />
            Webブラウザの設定で Cookie を無効にするか、アプリの設定等により収集を拒否することが可能です。
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b border-gray-100">4. 免責事項</h2>
          <p>
            当サイトからリンクやバナーなどによって他のサイトに移動された場合、移動先サイトで提供される情報、サービス等について一切の責任を負いません。
            <br />
            また、当サイトのコンテンツ・情報について、可能な限り正確な情報を掲載するよう努めておりますが、正確性や安全性を保証するものではありません。
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b border-gray-100">5. 著作権について</h2>
          <p>
            当サイトに掲載されている文章・画像・プログラム等のコンテンツの著作権は、当サイト運営者または各権利所有者に帰属します。
            <br />
            法的に認められる引用の範囲を超えて、無断で転載・複製することを禁止します。
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b border-gray-100">6. 個人情報の開示・訂正・削除について</h2>
          <p>
            ご本人から個人情報の開示、訂正、追加、削除または利用停止のご希望があった場合には、ご本人であることを確認のうえ、速やかに対応いたします。お問い合わせ窓口（
            <a href={`mailto:${businessInfo.email}`} className="text-blue-600 hover:underline">
              {businessInfo.email}
            </a>
            ）までご連絡ください。
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b border-gray-100">7. お問い合わせ</h2>
          <p className="mb-4">
            当サービスの個人情報の取扱に関するお問い合わせは、下記までご連絡ください。
          </p>
          <div className="bg-slate-50 p-6 rounded-lg border border-slate-100">
            <dl className="grid grid-cols-1 gap-y-2 sm:grid-cols-[auto_1fr] sm:gap-x-4">
              <dt className="font-bold text-slate-900">事業者名（屋号）：</dt>
              <dd>{businessInfo.tradeName}</dd>
              <dt className="font-bold text-slate-900">代表者：</dt>
              <dd>{businessInfo.representative}</dd>
              <dt className="font-bold text-slate-900">メールアドレス：</dt>
              <dd>
                <a href={`mailto:${businessInfo.email}`} className="text-blue-600 hover:text-blue-800 hover:underline break-all">
                  {businessInfo.email}
                </a>
              </dd>
              <dt className="font-bold text-slate-900">お問い合わせページ：</dt>
              <dd>
                <Link href="/contact" className="text-blue-600 hover:text-blue-800 hover:underline break-all">
                  {businessInfo.websiteUrl}/contact
                </Link>
              </dd>
            </dl>
          </div>
        </section>

        <p className="text-sm text-gray-500 pt-8 mt-12 border-t border-gray-200 text-right">
          最終改訂日：2026年12月7日
        </p>
      </div>
    </div>
  );
}
