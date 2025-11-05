import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function About() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          {/* Heading */}
          <h1 className="text-5xl md:text-6xl font-bold text-center mb-12 text-gray-900 dark:text-white">
            About <span className="text-pink-500">bookStore</span>
          </h1>

          {/* Content */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8 md:p-12 space-y-6">
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              Welcome to <span className="font-semibold text-pink-500">bookStore</span>, your premier destination for discovering and exploring a vast collection of books across multiple genres. We are dedicated to providing book lovers with an exceptional reading experience, offering carefully curated selections from fiction to business, self-help to fantasy, and everything in between.
            </p>

            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              Our mission is to make reading accessible and enjoyable for everyone. Whether you're looking for timeless classics like "The Great Gatsby" and "To Kill a Mockingbird," or seeking modern insights from bestsellers like "Atomic Habits" and "The Psychology of Money," we have something special for every reader. Each book in our collection is handpicked to ensure quality and value.
            </p>

            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              At <span className="font-semibold text-pink-500">bookStore</span>, we believe that books have the power to transform lives, inspire change, and open new worlds of imagination. Our user-friendly platform allows you to easily browse by category, search for your favorite titles or authors, and discover detailed information about each book before making your selection.
            </p>

            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              We are committed to fostering a community of readers and learners. Our bookstore is designed with you in mind, featuring a responsive and intuitive interface that works seamlessly across all devices. Thank you for choosing <span className="font-semibold text-pink-500">bookStore</span> as your trusted partner in your reading journey. Happy reading!
            </p>
          </div>

          {/* Go Home Button */}
          <div className="text-center mt-12">
            <button
              onClick={() => navigate("/")}
              className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200 text-lg shadow-lg hover:shadow-xl"
            >
              Go Home
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default About;

