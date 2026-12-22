import { useState } from "react";
import { Skeleton } from "../ui/skeleton";
import NextImage from "next/image";
import { Toggle } from "../ui/toggle";
import { Check, Plus } from "lucide-react";
import { Image } from "@/lib/types";

interface GalleryImageProps {
  image: Image;
  isSelected: boolean;
  onToggle: () => void;
  onOpen: () => void;
}

export default function GalleryImage(props: GalleryImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div
      className={`relative mb-3 break-inside-avoid cursor-pointer overflow-hidden rounded-xl border-2 transition-all ${
        props.isSelected ? "border-primary" : "border-transparent"
      }`}
      onClick={props.onOpen}
    >
      {!isLoaded && (
        <Skeleton className="absolute inset-0 z-10 h-full w-full rounded-none" />
      )}

      <NextImage
        src={props.image.url}
        alt="Фотография из галереи"
        width={800}
        height={800}
        onLoad={() => setIsLoaded(true)}
        className={`h-auto w-full object-cover transition-all duration-300 ${
          isLoaded ? "opacity-100" : "opacity-0"
        } ${props.isSelected ? "brightness-90" : "hover:scale-105"}`}
      />

      <Toggle
        pressed={props.isSelected}
        onPressedChange={props.onToggle}
        className="absolute bottom-3 right-3 h-9 gap-2 rounded-full border border-white/20 bg-black/60 px-3 text-white backdrop-blur-md hover:bg-black/80 hover:text-white data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-white"
        onClick={(event) => event.stopPropagation()}
      >
        <span>{props.image.price} руб.</span>
        {props.isSelected ? (
          <Check className="size-4" />
        ) : (
          <Plus className="size-4" />
        )}
      </Toggle>
    </div>
  );
}
