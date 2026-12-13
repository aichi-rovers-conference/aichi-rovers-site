import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ARC Web 移行のお知らせ",
  description:
    "旧ARC Webは閉鎖しました。新しいARC Webをご利用ください。",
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
            新しいARC Webはこちら
          </h2>
          <p className="mt-3 leading-relaxed text-emerald-900">
            今後の行事申込や各種案内は、新しいARC Webをご利用ください。ブックマークの変更をお願いいたします。
          </p>
          <a
            href="https://aichi-rovers-conference.web.app/"
            className="mt-5 inline-block rounded-lg bg-emerald-600 px-6 py-3 font-bold text-white transition hover:bg-emerald-700"
          >
            新しいARC Webを開く
          </a>
          <p className="mt-3 break-all text-sm text-emerald-800">
            https://aichi-rovers-conference.web.app/
          </p>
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
