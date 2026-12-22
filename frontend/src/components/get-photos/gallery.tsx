import { Image } from "@/lib/types";
import { useState } from "react";

import { Button } from "../ui/button";
import GalleryImage from "./gallery-image";
import GalleryLightbox from "./gallery-preview";

interface GalleryProps {
  images: Image[];
  onCheckout: () => void;
}

export default function Gallery(props: GalleryProps) {
  const [selectedImages, setSelectedImages] = useState<number[]>([]);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);

  const toggleImage = (id: number) => {
    setSelectedImages((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <section>
      <div className="columns-2 gap-3 space-y-3 sm:columns-3 lg:columns-4">
        {props.images.map((image, index) => (
          <GalleryImage
            key={image.id}
            image={image}
            isSelected={selectedImages.includes(image.id)}
            onToggle={() => toggleImage(image.id)}
            onOpen={() => setPreviewIndex(index)}
          />
        ))}
      </div>

      <div className="mt-6 flex justify-end">
        <Button
          disabled={selectedImages.length === 0}
          className="w-full gap-2 rounded-xl sm:w-auto"
          onClick={props.onCheckout}
        >
          <span>Перейти к оплате</span>
          <span>
            ({selectedImages.length} шт -{" "}
            {props.images
              .filter((image) => selectedImages.includes(image.id))
              .reduce((sum, image) => sum + image.price, 0)}{" "}
            руб)
          </span>
        </Button>
      </div>

      {previewIndex !== null && (
        <GalleryLightbox
          images={props.images}
          startIndex={previewIndex}
          selectedImages={selectedImages}
          onToggle={toggleImage}
          onClose={() => setPreviewIndex(null)}
        />
      )}
    </section>
  );
}
