// BookDetailsをLinkでラップする

import Link from "next/link";
import BookDetails from "./BookDetails";

export default function LinkedBookDetails({ index, book }) {
  return (
    // Link内の領域をクリックするとhrefのリンクに遷移する
    <Link href={`/edit/${book.id}`}>
      <div className="hover:bg-green-50">
        <BookDetails index={index} book={book} />
      </div>
    </Link>
  );
}
