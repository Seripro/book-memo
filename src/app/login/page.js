"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async () => {
    // 連続クリック防止
    if (loading) return;

    // email or passwordが入力されていない場合
    if (!email || !password) {
      setError("メールアドレスとパスワードを入力してください");
      return;
    }

    setLoading(true);
    setError("");

    try {
      // supabaseにログイン要求
      const { data, error: loginError } =
        await supabase.auth.signInWithPassword({
          email,
          password,
        });
      // supabaseからerrorが返ってきた場合
      if (loginError) {
        console.error("Login error:", loginError);

        // より詳細なエラーメッセージ
        if (loginError.message?.includes("Invalid login credentials")) {
          setError("メールアドレスまたはパスワードが正しくありません");
        } else if (loginError.message?.includes("Email not confirmed")) {
          setError(
            "メールアドレスが確認されていません。受信トレイを確認してください",
          );
        } else if (loginError.status === 400) {
          setError(
            "ログイン情報が無効です。メールアドレスとパスワードを確認してください",
          );
        } else {
          setError(`エラー: ${loginError.message}`);
        }
        setLoading(false);
      } else {
        console.log("Login successful:", data);
        router.push("/");
      }
    } catch (err) {
      console.error("Unexpected error:", err);
      setError("予期しないエラーが発生しました。もう一度お試しください");
      setLoading(false);
    }
  };

  // Enterでログイン可能にする
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleLogin();
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "60px auto", padding: "20px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>ログイン</h1>

      {error && (
        <div
          style={{
            backgroundColor: "#fee",
            color: "#c00",
            padding: "10px",
            borderRadius: "4px",
            marginBottom: "15px",
          }}
        >
          {error}
        </div>
      )}

      <input
        placeholder="メールアドレス"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        onKeyPress={handleKeyPress}
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "15px",
          border: "1px solid #ddd",
          borderRadius: "4px",
          boxSizing: "border-box",
        }}
      />

      <input
        type="password"
        placeholder="パスワード"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        onKeyPress={handleKeyPress}
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "15px",
          border: "1px solid #ddd",
          borderRadius: "4px",
          boxSizing: "border-box",
        }}
      />

      <button
        onClick={handleLogin}
        disabled={loading}
        style={{
          width: "100%",
          padding: "10px",
          backgroundColor: loading ? "#ccc" : "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: loading ? "not-allowed" : "pointer",
          fontSize: "16px",
          marginBottom: "15px",
        }}
      >
        {loading ? "ログイン中..." : "ログイン"}
      </button>

      <div style={{ textAlign: "center", fontSize: "14px" }}>
        アカウントをお持ちでないですか？{" "}
        <Link
          href="/signup"
          style={{ color: "#2563eb", textDecoration: "none" }}
        >
          サインアップ
        </Link>
      </div>
    </div>
  );
}
