import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ARC Web 閉鎖のお知らせ",
  description: "愛知ローバース会議 ARC Web は閉鎖いたしました。",
};

export default function ClosedPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-50 px-6 py-16">
      <div className="w-full max-w-2xl rounded-2xl bg-white p-8 shadow-sm ring-1 ring-neutral-200 sm:p-12">
        <p className="text-sm font-medium tracking-wide text-neutral-500">
          Aichi Rovers Conference
        </p>
        <h1 className="mt-3 text-3xl font-bold text-neutral-900">
          ARC Web 閉鎖のお知らせ
        </h1>
        <div className="mt-6 space-y-4 leading-relaxed text-neutral-700">
          <p>
            平素より愛知ローバース会議の活動にご理解・ご協力をいただき、ありがとうございます。
          </p>
          <p>
            本サイト「ARC Web」は閉鎖いたしました。これに伴い、行事の参加登録、QR受付、目安箱、運営委員専用ページなど、本サイトのすべての機能を終了しています。
          </p>
          <p>
            新しいウェブサイトについては、準備が整い次第、愛知ローバース会議の公式SNS等でお知らせいたします。
          </p>
          <p>
            本サイトに登録いただいた個人情報につきましては、関係法令および本会議の定めに従い、適切に処理いたします。
          </p>
        </div>
        <p className="mt-10 border-t border-neutral-200 pt-6 text-sm text-neutral-500">
          愛知ローバース会議
        </p>
      </div>
    </main>
  );
}
