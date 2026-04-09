"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabaseClient";
import { addReview, removeReview } from "@/lib/actions";

// {src: {id, read, memo}}  ネストされたオブジェクトの分割代入
export default function FormEdit({ src: { id, read, memo } }) {
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [userId, setUserId] = useState(null);

  // クライアント側でユーザー ID を取得
  useEffect(() => {
    async function getUser() {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setUserId(user?.id);
    }
    getUser();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);
    try {
      // formの内容をFormData型でまとめる
      const formData = new FormData(e.target);
      // userId をサーバーアクションに渡す
      formData.append("userId", userId);
      await addReview(formData);
    } catch (err) {
      setError(err?.message || "レビューの保存に失敗しました");
      setIsLoading(false);
    }
  };

  const handleDelete = async (e) => {
    e.preventDefault();
    if (!confirm("本当に削除してもよろしいですか？")) {
      return;
    }
    setError(null);
    setIsLoading(true);
    try {
      const form = e.currentTarget.closest("form");
      if (!form) {
        throw new Error("フォームが見つかりませんでした");
      }
      const formData = new FormData(form);
      // userId をサーバーアクションに渡す
      formData.append("userId", userId);
      await removeReview(formData);
    } catch (err) {
      setError(err?.message || "レビューの削除に失敗しました");
      setIsLoading(false);
    }
  };

  return (
    // formで入力された内容が自動でaddReviewの引数に入る。
    <form onSubmit={handleSubmit}>
      {error && (
        <div className="mb-3 p-3 bg-red-100 border-2 border-red-500 rounded text-red-700">
          エラー: {error}
        </div>
      )}
      <input type="hidden" name="id" defaultValue={id} />
      <div className="mb-3">
        <label className="font-bold" htmlFor="read">
          読了日：
        </label>
        <input
          type="date"
          id="read"
          name="read"
          className="block bg-gray-100 border-2 border-gray-600 rounded focus:bg-white focus:outline-none focus:border-red-500"
          defaultValue={read}
          disabled={isLoading}
        />
      </div>
      <div className="mb-3">
        <label className="font-bold" htmlFor="memo">
          感想：
        </label>
        <textarea
          id="memo"
          name="memo"
          rows="3"
          className="block bg-gray-100 border-2 border-gray-600 w-full rounded focus:bg-white focus:outline-none focus:border-red-500"
          defaultValue={memo}
          disabled={isLoading}
        ></textarea>
      </div>
      <button
        type="submit"
        className="bg-blue-600 text-white rounded px-4 py-2 mr-2 hover:bg-blue-500 disabled:bg-gray-400 disabled:cursor-not-allowed"
        disabled={isLoading || !userId}
      >
        {isLoading ? "処理中..." : "登録"}
      </button>
      <button
        type="button"
        className="bg-red-600 text-white rounded px-4 py-2 hover:bg-red-500 disabled:bg-gray-400 disabled:cursor-not-allowed"
        onClick={handleDelete}
        disabled={isLoading || !userId}
      >
        {isLoading ? "処理中..." : "削除"}
      </button>
    </form>
  );
}
