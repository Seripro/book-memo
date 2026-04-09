"use server";
// そのままだとクライアント側で実行できないのでgetAllActionをラップしている。
import { getAllReviews } from "@/lib/getter";

export async function fetchReviewsAction(userId) {
  try {
    const reviews = await getAllReviews(userId);
    return { reviews, error: null };
  } catch (error) {
    console.error("Error fetching reviews:", error);
    return { reviews: [], error: error.message };
  }
}
