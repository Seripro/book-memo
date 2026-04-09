"use client";

import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      const { error } = await supabase.auth.signOut();

      if (error) {
        console.error("Logout error:", error);
        alert("ログアウトに失敗しました");
      } else {
        // ログアウト成功後、ログイン画面にリダイレクト
        router.push("/login");
        router.refresh(); // ページを完全にリフレッシュ
      }
    } catch (err) {
      console.error("Unexpected error:", err);
      alert("予期しないエラーが発生しました");
    }
  };

  return (
    <button type="button" onClick={handleLogout}>
      ログアウト
    </button>
  );
}
