import ScienceBooks from "./science_books";
export default function Library({ address, scienceBooks }) {
  return (
    <div>
      <h2
        style={{
          color: "#17ee21aa",
        }}
      >
        My National Central Library
      </h2>
      <p style={{ color: "#cb07d5d3" }}>Address: {address}</p>
      <div>
        <h2>Science Books</h2>
        <p>Book Collection: {scienceBooks.length}</p>
        <div>
          {scienceBooks.map((scienceBook) => (
            <ScienceBooks
              key={scienceBook.book_id}
              scienceBook={scienceBook}
            ></ScienceBooks>
          ))}
        </div>
      </div>
    </div>
  );
}
