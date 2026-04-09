"use server";
// レビューの追加、削除を行う場所

import { redirect } from "next/navigation";

import prisma from "./prisma";
import { getBookById } from "./getter";

// レビュー情報を userId で取得するサーバーアクション
export async function getReviewById(id, userId) {
  if (!userId) {
    return null;
  }
  return await prisma.reviews.findUnique({
    where: {
      id_user_id: {
        id: id,
        user_id: userId,
      },
    },
  });
}

// レビュー内容を保存する関数
export async function addReview(data) {
  // dataはFormData型なので以下のように参照する
  // data.get("id")は辞書のキーワード検索みたいな感じ。idに対応する値を取得する。
  const book = await getBookById(data.get("id"));
  const userId = data.get("userId");

  console.log("AddReview - userId from client:", userId);

  if (!userId) {
    console.error("User ID not provided from client");
    redirect("/login");
  }
  try {
    // Reviewに保存する内容を整形
    const input = {
      title: book.title,
      author: book.author,
      price: Number(book.price),
      publisher: book.publisher,
      published: book.published,
      image: book.image,
      read: new Date(data.get("read")),
      memo: data.get("memo"),
      user_id: userId,
    };

    // upsert: 複合プライマリキー (id, user_id) で既存確認、存在なら更新、無ければ新規作成
    await prisma.reviews.upsert({
      where: {
        id_user_id: {
          id: data.get("id"),
          user_id: userId,
        },
      },
      update: input,
      create: Object.assign({}, input, { id: data.get("id") }),
    });

    redirect("/");
  } catch (error) {
    console.error("Error saving review:", error);
    throw error;
  }
}

// データを削除する関数
export async function removeReview(data) {
  const userId = data.get("userId");

  console.log("RemoveReview - userId from client:", userId);

  if (!userId) {
    console.error("User ID not provided from client");
    redirect("/login");
  }
  try {
    await prisma.reviews.delete({
      where: {
        id_user_id: {
          id: data.get("id"),
          user_id: userId,
        },
      },
    });

    redirect("/");
  } catch (error) {
    console.error("Error deleting review:", error);
    throw error;
  }
}
