import React from "react";
import { useNavigate } from "react-router-dom";

function BookCard({ book }) {
  const navigate = useNavigate();

  // Truncate description to 120 characters
  const truncatedDescription = book.description.length > 120 
    ? book.description.substring(0, 120) + "..." 
    : book.description;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col">
      {/* Book Image */}
      <div className="w-full h-64 overflow-hidden bg-gray-200">
        <img
          src={book.image}
          alt={book.title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Card Content */}
      <div className="p-5 flex flex-col flex-grow">
        {/* Category Tag */}
        <div className="mb-3">
          <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200">
            {book.category}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
          {book.title}
        </h3>

        {/* Author */}
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
          by <span className="font-medium">{book.author}</span>
        </p>

        {/* Description */}
        <p className="text-sm text-gray-700 dark:text-gray-400 mb-4 flex-grow">
          {truncatedDescription}
        </p>

        {/* Price and Button */}
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">
            ${book.price}
          </div>
          <button 
            onClick={() => navigate(`/book/${book.id}`)}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-200 text-sm"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookCard;

