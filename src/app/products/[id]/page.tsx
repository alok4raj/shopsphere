"use client";

import Image from "next/image";
import { useState } from "react";
import { products } from "@/lib/products";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/hooks/use-cart";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Star, Minus, Plus } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const { id } = params;

  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const product = products.find((p) => p.id === id);
  const placeholderImage = PlaceHolderImages.find(
    (img) => img.id === product?.imageId
  );

  if (!product || !placeholderImage) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold">Product not found</h1>
      </div>
    );
  }

  const handleQuantityChange = (change: number) => {
    setQuantity((prev) => Math.max(1, prev + change));
  };

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-2 gap-12">
        <div className="md:sticky top-24 self-start">
          <Image
            src={placeholderImage.imageUrl}
            alt={product.name}
            width={800}
            height={600}
            className="rounded-lg object-cover w-full shadow-lg"
            data-ai-hint={placeholderImage.imageHint}
          />
        </div>

        <div>
          <h1 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {product.name}
          </h1>
          <div className="mt-3 flex items-center">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-5 w-5 ${
                    i < Math.round(product.rating)
                      ? "text-yellow-400 fill-yellow-400"
                      : "text-gray-300"
                  }`}
                />
              ))}
            </div>
            <p className="ml-2 text-sm text-muted-foreground">
              {product.rating} ({Math.floor(Math.random() * 100 + 50)} reviews)
            </p>
          </div>

          <p className="mt-4 text-3xl text-foreground">
            {formatPrice(product.price)}
          </p>

          <Separator className="my-6" />

          <p className="text-base text-muted-foreground">
            {product.longDescription}
          </p>

          <div className="mt-8">
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => handleQuantityChange(-1)}
                  className="h-10 w-10"
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <Input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="w-16 text-center h-10 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  min="1"
                />
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => handleQuantityChange(1)}
                  className="h-10 w-10"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <Button
                size="lg"
                className="flex-1"
                onClick={() => addToCart(product, quantity)}
              >
                Add to Cart
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
