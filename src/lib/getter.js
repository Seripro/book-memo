import prisma from "./prisma";

// fetchしたオブジェクトを整形
export function createBook(book) {
  const authors = book.volumeInfo.authors;
  const price = book.saleInfo.listPrice;
  const img = book.volumeInfo.imageLinks;
  return {
    id: book.id,
    title: book.volumeInfo.title,
    author: authors ? authors.join(",") : "",
    price: price ? price.amount : 0,
    publisher: book.volumeInfo.publisher,
    published: book.volumeInfo.publishedDate,
    image: img ? img.smallThumbnail : "/vercel.svg",
  };
}

// キーワード検索で取得した本情報を整形してリストで返す
export async function getBooksByKeyword(keyword) {
  try {
    // .envからAPIキーを取得
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_BOOKS_API_KEY;

    // APIキーがないとき
    if (!apiKey) {
      console.error(
        "API Key is not set. Please set NEXT_PUBLIC_GOOGLE_BOOKS_API_KEY in .env.local",
      );
      return [];
    }

    const url = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(keyword)}&langRestrict=ja&maxResults=20&printType=books&key=${apiKey}`;

    // 1時間キャッシュをのこす設定でfetch
    const res = await fetch(url, {
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      console.error(`API Error: ${res.status}`);
      return [];
    }

    // 返ってきたjsonをjsのオブジェクトに変換
    const result = await res.json();
    const books = [];

    if (!result.items) {
      console.log(`No items found for keyword: ${keyword}`);
      return books;
    }

    // 本を一冊ずつbooksリストに入れる
    for (const b of result.items) {
      books.push(createBook(b));
    }

    return books;
  } catch (error) {
    console.error(`Fetch error: ${error.message}`);
    return [];
  }
}

// 一意のid検索で取得した本情報を整形して返す
export async function getBookById(id) {
  try {
    // .envからAPIキーを取得
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_BOOKS_API_KEY;

    if (!apiKey) {
      console.error("API Key is not set");
      return null;
    }

    const url = `https://www.googleapis.com/books/v1/volumes/${id}?key=${apiKey}`;

    // 1時間キャッシュをのこす設定でfetch
    const res = await fetch(url, {
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      console.error(`API Error: ${res.status}`);
      return null;
    }

    // 返ってきたjsonをjsのオブジェクトに変換
    const result = await res.json();
    return createBook(result);
  } catch (error) {
    console.error(`Fetch error: ${error.message}`);
    return null;
  }
}

// 保存したレビュー情報を全件取得（降順）
export async function getAllReviews(userId) {
  if (!userId) {
    return null;
  }
  return await prisma.reviews.findMany({
    orderBy: {
      read: "desc",
    },
    where: {
      user_id: userId,
    },
  });
}
