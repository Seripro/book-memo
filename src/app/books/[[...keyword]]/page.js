"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useAuthProtection } from "@/lib/useAuthProtection";
import { getBooksByKeyword } from "@/lib/getter";
import LinkedBookDetails from "@/components/LinkedBookDetails";

export default function BookResult() {
  const params = useParams(); // urlから[keyword]を取得
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  // 認証チェックを有効化
  useAuthProtection(true);

  useEffect(() => {
    async function loadBooks() {
      try {
        // キーワードを取得。なければデフォルトの"React"
        const keyword = params?.keyword?.[0] || "React";
        // キーワードで本の情報を取得
        const data = await getBooksByKeyword(keyword);
        // 本情報をstateで管理
        setBooks(data);
      } catch (error) {
        console.error("Error fetching books:", error);
      } finally {
        setLoading(false);
      }
    }

    loadBooks();
  }, [params]);

  if (loading) {
    return <div style={{ padding: "40px" }}>読み込み中...</div>;
  }

  return (
    <>
      {books.map((b, i) => (
        <LinkedBookDetails book={b} index={i + 1} key={b.id} />
      ))}
    </>
  );
}
