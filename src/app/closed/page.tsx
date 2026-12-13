import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ARC Web 移行のお知らせ",
  description:
    "旧ARC Webは閉鎖しました。新しいARC Webをご利用ください。",
};

const fontFamily =
  '"Noto Sans JP", "Yu Gothic", "Hiragino Kaku Gothic ProN", Meiryo, sans-serif';

export default function ClosedPage() {
  return (
    <main
      className="min-h-screen bg-[#f5f5f2] text-[#202020]"
      style={{ fontFamily }}
    >
      <div className="h-1.5 bg-[#b91c1c]" />
      <div className="mx-auto w-full max-w-[680px] px-6 pb-20 pt-10 sm:px-8 sm:pt-14">
        <header className="flex items-baseline justify-between gap-4 border-b border-[#d8d8d2] pb-5">
          <p className="text-[15px] font-bold tracking-wide">
            愛知ローバース会議
          </p>
          <p className="shrink-0 text-[13px] text-[#626262]">旧ARC Web</p>
        </header>

        <h1 className="mt-12 text-[32px] font-bold leading-snug sm:text-[40px]">
          ARC Webは
          <br />
          新しいサイトへ移行しました
        </h1>

        <div className="mt-8 space-y-4 text-[16px] leading-[1.9] text-[#333333]">
          <p>
            平素より愛知ローバース会議の活動にご理解・ご協力をいただき、ありがとうございます。
          </p>
          <p>
            このサイト（旧ARC
            Web）は閉鎖いたしました。今後の行事申込や各種案内は、新しいARC
            Webをご利用ください。ブックマークの変更をお願いいたします。
          </p>
        </div>

        <dl className="mt-10 border-y border-[#d8d8d2] text-[15px] leading-relaxed">
          <div className="grid grid-cols-[72px_1fr] gap-4 border-b border-[#e5e5e2] py-4">
            <dt className="font-bold text-[#626262]">旧サイト</dt>
            <dd>
              <span className="line-through decoration-[#b91c1c] decoration-2">
                aichirovers.com
              </span>
              <span className="ml-3 text-[#626262]">閉鎖済み</span>
            </dd>
          </div>
          <div className="grid grid-cols-[72px_1fr] gap-4 py-4">
            <dt className="font-bold text-[#b91c1c]">新サイト</dt>
            <dd className="break-all font-bold">
              aichi-rovers-conference.web.app
            </dd>
          </div>
        </dl>

        <a
          href="https://aichi-rovers-conference.web.app/"
          className="mt-8 inline-block rounded bg-[#b91c1c] px-8 py-4 text-[16px] font-bold text-white transition-colors hover:bg-[#991b1b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b91c1c]"
        >
          新しいARC Webを開く
        </a>

        <section className="mt-14">
          <h2 className="text-[17px] font-bold">終了した機能</h2>
          <p className="mt-3 text-[15px] leading-[1.9] text-[#333333]">
            行事の参加登録、QR受付、目安箱、運営委員専用ページなど、本サイトのすべての機能は終了しています。
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-[17px] font-bold">個人情報の取り扱い</h2>
          <p className="mt-3 text-[15px] leading-[1.9] text-[#333333]">
            本サイトに登録いただいた個人情報につきましては、関係法令および本会議の定めに従い、適切に処理いたします。
          </p>
        </section>

        <footer className="mt-16 border-t border-[#d8d8d2] pt-5 text-[14px] text-[#626262]">
          愛知ローバース会議
        </footer>
      </div>
    </main>
  );
}
