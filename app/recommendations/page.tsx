import React, { FunctionComponent } from "react";
import { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { book_data } from "./book_data";
import BookCard from "../../components/BookCard";

export const metadata: Metadata = pageMeta({
  title: "Book Recommendations | E-Summit'27 IIT BHU",
  description: "Books on entrepreneurship and life recommended by E-Cell, IIT (BHU) Varanasi, with reader reviews.",
  path: "/recommendations",
});

const RecommendationsPage: FunctionComponent = () => {
  return (
    <section>
      <div className="pt-24 w-full min-h-screen flex flex-col items-center">
        <h1 className="text-6xl m-4 font-semibold">Book Recommendations</h1>
            <div className="flex flex-wrap justify-center">
              {book_data.map((book, index) => (
                <BookCard
                  title={book.title}
                  author={book.author}
                  imgURL={book.imgURL}
                  reviews={book.reviews}
                  index={index} // Passing the index prop
                  key={index}
                />
              ))}
            </div>
      </div>
    </section>
  );
};

export default RecommendationsPage;
