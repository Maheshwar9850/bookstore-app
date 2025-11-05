import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { booksData } from "../data/books";

function BookDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const book = booksData.find((b) => b.id === parseInt(id));

  if (!book) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Book Not Found
            </h1>
            <button
              onClick={() => navigate("/course")}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-200"
            >
              Back to Books
            </button>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          {/* Back Button */}
          <button
            onClick={() => navigate("/course")}
            className="mb-8 flex items-center text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Books
          </button>

          {/* Main Content */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden">
            <div className="md:flex">
              {/* Book Image */}
              <div className="md:w-1/3 bg-gray-100 dark:bg-gray-900 p-8 flex items-center justify-center">
                <img
                  src={book.image}
                  alt={book.title}
                  className="w-full max-w-sm h-auto rounded-lg shadow-lg object-cover"
                />
              </div>

              {/* Book Details */}
              <div className="md:w-2/3 p-8 md:p-12">
                {/* Category Tag */}
                <div className="mb-4">
                  <span className="inline-block px-4 py-2 text-sm font-semibold rounded-full bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200">
                    {book.category}
                  </span>
                </div>

                {/* Title */}
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                  {book.title}
                </h1>

                {/* Author */}
                <p className="text-xl text-gray-600 dark:text-gray-300 mb-6">
                  by <span className="font-semibold text-gray-900 dark:text-white">{book.author}</span>
                </p>

                {/* Price */}
                <div className="mb-8">
                  <span className="text-4xl font-bold text-green-600 dark:text-green-400">
                    ${book.price}
                  </span>
                </div>

                {/* Description */}
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    Description
                  </h2>
                  <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                    {book.description}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200 text-lg">
                    Add to Cart
                  </button>
                  <button className="px-8 py-4 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-semibold rounded-lg transition-colors duration-200 text-lg">
                    Add to Wishlist
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default BookDetails;

