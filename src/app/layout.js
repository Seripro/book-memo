import Link from "next/link";
import "./globals.css";
import { Inconsolata } from "next/font/google";
import LogoutButton from "@/components/LogoutButton";

const fnt = Inconsolata({ subsets: ["latin"] });

export const metadata = {
  title: "Reading Recorder",
  description: "自分が読んだ書籍の記録を残すためのアプリ",
};

function Header() {
  return (
    <header>
      <h1 className="text-4xl text-indigo-800 font-bold my-2">
        Reading Recorder
      </h1>
      <ul className="flex bg-blue-600 mb-4 pl-2">
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/books">Search</Link>
        </li>
        <li>
          <a href="https://wings.msn.to/" target="_blank" rel="noreferrer">
            Support
          </a>
        </li>
        <li style={{ marginLeft: "auto", paddingRight: "10px" }}>
          <LogoutButton />
        </li>
      </ul>
    </header>
  );
}

export default function RootLayout({ children }) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <body className={fnt.className}>
        <Header />
        <div>{children}</div>
      </body>
    </html>
  );
}
