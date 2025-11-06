import "./App.css";
export default function ScienceBooks({ scienceBook }) {
  console.log("Science Books", scienceBook);
  return (
    <div className="books">
      <p>Books ISBN: {scienceBook.book_id}</p>
      <p>Books Name: {scienceBook.book_name}</p>
      <p>Books Price: {scienceBook.price}</p>
    </div>
  );
}
