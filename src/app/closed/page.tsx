import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ARC Web 移行のお知らせ",
  description:
    "旧ARC Webは閉鎖し、新しいARC Webへ移行します。",
};

export default function ClosedPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-50 px-6 py-16">
      <div className="w-full max-w-2xl rounded-2xl bg-white p-8 shadow-sm ring-1 ring-neutral-200 sm:p-12">
        <p className="text-sm font-medium tracking-wide text-neutral-500">
          Aichi Rovers Conference
        </p>
        <h1 className="mt-3 text-3xl font-bold text-neutral-900">
          ARC Web 移行のお知らせ
        </h1>
        <div className="mt-6 space-y-4 leading-relaxed text-neutral-700">
          <p>
            平素より愛知ローバース会議の活動にご理解・ご協力をいただき、ありがとうございます。
          </p>
          <p>
            このサイトは旧ARC Webです。新しいARC Webへの移行に伴い、本サイトは閉鎖いたしました。行事の参加登録、QR受付、目安箱、運営委員専用ページなど、本サイトのすべての機能は終了しています。
          </p>
        </div>

        <section className="mt-8 rounded-xl bg-emerald-50 p-6 ring-1 ring-emerald-200">
          <h2 className="text-xl font-bold text-emerald-900">
            新しいARC Webについて
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-emerald-900">
            <li>新しいARC Webは現在準備中です。</li>
            <li>
              公開日と新しいURLは、準備が整い次第、愛知ローバース会議の公式SNS等でお知らせします。
            </li>
            <li>
              新サイト公開までの行事申込や連絡方法は、各行事の案内をご確認ください。
            </li>
          </ul>
        </section>

        <p className="mt-8 leading-relaxed text-neutral-700">
          本サイトに登録いただいた個人情報につきましては、関係法令および本会議の定めに従い、適切に処理いたします。
        </p>
        <p className="mt-10 border-t border-neutral-200 pt-6 text-sm text-neutral-500">
          愛知ローバース会議
        </p>
      </div>
    </main>
  );
}
