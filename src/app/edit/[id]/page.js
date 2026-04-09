import BookDetails from "@/components/BookDetails";
import { getBookById } from "@/lib/getter";
import EditPageWrapper from "@/components/EditPageWrapper";

export default async function EditPage(props) {
  // propsにはpathパラメータの情報が含まれている
  const params = await props.params;
  // Google Books APIから本のデータをidで取得
  const book = await getBookById(params.id);

  return (
    <div id="form">
      <BookDetails book={book} />
      <hr />
      <EditPageWrapper bookId={book.id} />
    </div>
  );
}
