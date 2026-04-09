"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabaseClient";

export default function Signup() {
  // フォームの入力値を管理
  const [email, setEmail] = useState(""); // メールアドレス
  const [password, setPassword] = useState(""); // パスワード
  const [confirmPassword, setConfirmPassword] = useState(""); // パスワード確認

  // フォーム送信状態とエラー・成功メッセージ
  const [loading, setLoading] = useState(false); // 登録処理中フラグ
  const [error, setError] = useState(""); // エラーメッセージ
  const [success, setSuccess] = useState(""); // 成功メッセージ

  // サインアップ処理のメイン関数
  const handleSignup = async () => {
    // 連続クリック防止：既に処理中なら何もしない
    if (loading) return;

    // バリデーション1：空フィールドのチェック
    // email、password、confirmPassword のいずれかが空なら停止
    if (!email || !password || !confirmPassword) {
      setError("すべてのフィールドを入力してください");
      return;
    }

    // バリデーション2：メールアドレスの形式チェック
    // 「文字@文字.文字」の形式でないと不正
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("有効なメールアドレスを入力してください");
      return;
    }

    // バリデーション3：パスワード一致確認
    // パスワードとパスワード（確認）が同じか確認
    if (password !== confirmPassword) {
      setError("パスワードが一致しません");
      return;
    }

    // バリデーション4：パスワードの長さチェック
    // セキュリティのため最低6文字は必須
    if (password.length < 6) {
      setError("パスワードは6文字以上である必要があります");
      return;
    }

    // バリデーション OK → 処理開始
    setLoading(true); // ローディング状態ON
    setError(""); // 前のエラーをクリア
    setSuccess(""); // 前の成功メッセージをクリア

    try {
      // Supabase の認証リクエスト
      // emailRedirectTo：メール確認後のコールバックURL
      const { error: signupError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (signupError) {
        // Supabase からエラーが返ってきた場合
        // エラーの種類によって異なるメッセージを表示
        if (
          signupError.status === 429 ||
          signupError.message?.includes("rate")
        ) {
          // ステータス429 = Too Many Requests（レート制限）
          setError(
            "登録リクエストが多すぎます。しばらく待ってからもう一度お試しください。\n別のメールアドレスを試すか、既に登録済みの場合はログインしてください。",
          );
        } else if (signupError.message?.includes("already registered")) {
          // メールアドレスが既に登録されている
          setError(
            "このメールアドレスは既に登録されています。ログインするか、別のメールアドレスを使用してください。",
          );
        } else {
          // その他のエラー
          setError(signupError.message);
        }
        setLoading(false);
      } else {
        // 登録成功の場合
        setSuccess(
          "登録成功！メールアドレスを確認してください。確認後、ログインしてください。",
        );
        // フォームをリセット
        setEmail("");
        setPassword("");
        setConfirmPassword("");
        setLoading(false);
      }
    } catch (err) {
      // ネットワークエラーや予期しないエラー
      setError("予期しないエラーが発生しました。もう一度お試しください。");
      setLoading(false);
    }
  };

  // キーボードイベント：Enter キー押下で登録処理を実行
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSignup();
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "60px auto", padding: "20px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
        サインアップ
      </h1>

      {/* エラーメッセージの表示（赤背景） */}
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

      {/* 成功メッセージの表示（緑背景） */}
      {success && (
        <div
          style={{
            backgroundColor: "#efe",
            color: "#060",
            padding: "10px",
            borderRadius: "4px",
            marginBottom: "15px",
          }}
        >
          {success}
        </div>
      )}

      {/* メールアドレス入力欄 */}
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

      {/* パスワード入力欄 */}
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

      {/* パスワード確認入力欄 */}
      <input
        type="password"
        placeholder="パスワード（確認）"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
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

      {/* 登録ボタン：登録処理中は無効化 */}
      <button
        onClick={handleSignup}
        disabled={loading}
        style={{
          width: "100%",
          padding: "10px",
          backgroundColor: loading ? "#ccc" : "#16a34a",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: loading ? "not-allowed" : "pointer",
          fontSize: "16px",
          marginBottom: "15px",
        }}
      >
        {loading ? "登録中..." : "登録"}
      </button>

      {/* ログインページへのリンク */}
      <div style={{ textAlign: "center", fontSize: "14px" }}>
        既にアカウントをお持ちですか？{" "}
        <Link
          href="/login"
          style={{ color: "#2563eb", textDecoration: "none" }}
        >
          ログイン
        </Link>
      </div>
    </div>
  );
}
