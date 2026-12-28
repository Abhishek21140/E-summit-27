import type React from "react";
import HoverLink from "@/components/ui/HoverLink";
import { Card, CardContent } from "./ui/card";
import Image from "@/components/ui/Pic";
interface Review {
  reviewer: string;
  comment: string;
  rating: number;
}

interface BookCardProps {
  title: string;
  author: string;
  imgURL: string;
  reviews: Review[];
  index: number;
}

const BookCard: React.FC<BookCardProps> = ({
  title,
  author,
  imgURL,
  reviews,
  index,
}) => {
  return (
    <Card className="m-2 w-64">
      <CardContent className="p-4">
        <Image
          src={imgURL || "/placeholder.svg"}
          alt={title}
          width={278}
          height={436}
          sizes="224px"
          priority={index === 0}
          className="w-full h-full object-cover rounded mb-4"
        />
        <HoverLink href={`/recommendations/${index}`}>
          <h2 className="text-xl font-bold hover:underline">{title}</h2>
        </HoverLink>
        <p className="text-gray-500">by {author}</p>

        
      </CardContent>
    </Card>
  );
};

export default BookCard;
