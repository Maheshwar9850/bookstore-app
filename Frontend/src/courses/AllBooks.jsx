import React, { useState } from "react";
import books from "./bookData";

const AllBooks = () => {
  const [search, setSearch] = useState("");

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="px-10 py-10">
      <h1 className="text-3xl font-bold text-center mb-6">
        Our Courses / Books
      </h1>

      {/* Search Box */}
      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Search books..."
          className="border px-4 py-2 w-1/3 rounded-lg shadow"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Book Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredBooks.map((book) => (
          <div
            key={book.id}
            className="bg-white shadow-md rounded-lg p-4 hover:scale-105 transition"
          >
            <img
              src={book.image}
              alt={book.title}
              className="h-52 w-full object-cover rounded-lg"
            />
            <h2 className="text-xl font-semibold mt-3">{book.title}</h2>
            <p className="text-gray-600">{book.category}</p>
            <p className="text-pink-600 font-bold mt-2">₹{book.price}</p>

            <button className="bg-pink-500 text-white px-4 py-2 rounded-lg mt-3 w-full">
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllBooks;
