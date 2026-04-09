"use client";

import { useEffect, useState } from "react";
import { useAuthProtection } from "@/lib/useAuthProtection";
import { fetchReviewsAction } from "@/app/actions-home";
import LinkedBookDetails from "@/components/LinkedBookDetails";
import { supabase } from "@/lib/supabaseClient";

export default function Home() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState(null);

  // 認証チェック
  useAuthProtection(true);

  useEffect(() => {
    async function loadUserAndReviews() {
      try {
        // ユーザー情報を取得
        const {
          data: { session },
        } = await supabase.auth.getSession();
        const currentUserId = session?.user?.id;
        // stateの更新は非同期（更新を待たれない）
        setUserId(currentUserId);

        // レビューを取得
        const { reviews: data, error } =
          // 直前でstateを更新しているので以下の引数ではstateの値は使わない。（更新されていない可能性がある）
          await fetchReviewsAction(currentUserId);
        // エラーの場合
        if (error) {
          console.error("Error fetching reviews:", error);
          setReviews([]);
        } else {
          setReviews(data);
        }
      } catch (error) {
        console.error("Unexpected error:", error);
      } finally {
        setLoading(false);
      }
    }

    loadUserAndReviews();
  }, []);

  if (loading) {
    return <div style={{ padding: "40px" }}>読み込み中...</div>;
  }

  return (
    // レビューがなければない場合のUIを表示、あるならレビューを表示
    <>
      {reviews.length === 0 ? (
        <div style={{ padding: "40px", textAlign: "center" }}>
          <p>レビューがまだありません。</p>
        </div>
      ) : (
        reviews.map((b, i) => (
          <LinkedBookDetails book={b} index={i + 1} key={b.id} />
        ))
      )}
    </>
  );
}
