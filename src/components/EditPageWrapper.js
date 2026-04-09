"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { getReviewById } from "@/lib/actions";
import FormEdit from "@/components/FormEdit";

export default function EditPageWrapper({ bookId }) {
  const [review, setReview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadReview() {
      try {
        // Client Component からユーザー ID を取得
        const {
          data: { user },
        } = await supabase.auth.getUser();
        const userId = user?.id;

        if (userId) {
          console.log("EditPageWrapper - UserId:", userId);
          // Server Action でレビューを取得
          const reviewData = await getReviewById(bookId, userId);
          console.log("EditPageWrapper - Review:", reviewData);
          setReview(reviewData);
        }
      } catch (error) {
        console.error("Error loading review:", error);
      } finally {
        setLoading(false);
      }
    }

    loadReview();
  }, [bookId]);

  if (loading) {
    return <div>読み込み中...</div>;
  }

  const read = (review?.read || new Date()).toLocaleDateString("sv-SE");

  return <FormEdit src={{ id: bookId, read, memo: review?.memo }} />;
}
