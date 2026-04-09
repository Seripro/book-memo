import Image from "next/image";

export default function BookDetails({ index, book }) {
  return (
    <div className="flex w-full mb-4">
      <div>
        <Image src={book.image} alt={book.title} width={128} height={192} />
      </div>
      <div>
        <ul className="list-none text-black ml-4">
          <li>{index && index + "."}</li>
          <li>
            {book.title} （{book.price}）
          </li>
          <li>{book.author}</li>
          <li>{book.publisher}刊</li>
          <li>{book.published}発売</li>
        </ul>
      </div>
    </div>
  );
}
