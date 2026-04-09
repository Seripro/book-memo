"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

// ヘッダーとして使われるコンポーネント
export default function BooksLayout({ children }) {
  const router = useRouter();
  const [keyword, setKeyword] = useState("");

  // 検索後にページ遷移
  const handleSearch = () => {
    router.push(`/books/${keyword}`);
  };

  // inputに入力されたキーワードをstateで管理
  const handleKeyword = (e) => {
    setKeyword(e.target.value);
  };

  return (
    <>
      <form>
        <input type="text" value={keyword} onChange={handleKeyword} />
        <button type="button" onClick={handleSearch}>
          検索
        </button>
      </form>
      <hr />
      {children}
    </>
  );
}
