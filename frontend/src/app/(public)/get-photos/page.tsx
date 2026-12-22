"use client";

import Gallery from "@/components/get-photos/gallery";
import PhotoRequestForm from "@/components/get-photos/photo-request-form";
import Stepper from "@/components/ui/stepper";
import { searchByCode } from "@/lib/api";
import { Image, PhotoSearchRequest } from "@/lib/types";
import { useState } from "react";

export default function GetPhotosPage() {
  const steps = ["данные", "выбор", "оплата"];

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [images, setImages] = useState<Image[]>([]);

  const handleSearch = async (request: PhotoSearchRequest) => {
    setIsLoading(true);

    const response = await searchByCode(request.code);
    setImages(response);
    setCurrentStepIndex(steps.findIndex((step) => step === "выбор"));

    setIsLoading(false);
  };

  const handleCheckout = () => {
    // console.log("Выбранные фотографии:", selectedImages);
    setCurrentStepIndex(2);
  };

  const renderStep = () => {
    switch (steps[currentStepIndex]) {
      case "данные":
        return (
          <div className="w-full max-w-xl pt-4">
            <PhotoRequestForm onSearch={handleSearch} isLoading={isLoading} />
          </div>
        );
      case "выбор":
        return (
          <div className="w-full max-w-xl lg:max-w-5xl pt-4">
            <Gallery images={images} onCheckout={handleCheckout} />
          </div>
        );
      case "оплата":
        return (
          <div className="flex w-full flex-col items-center justify-center gap-6 pt-20">
            <div className="animate-bounce text-7xl">💸</div>

            <h2 className="animate-gradient bg-gradient-to-r from-yellow-400 via-amber-300 via-pink-400 to-yellow-400 bg-[length:300%_auto] bg-clip-text text-center text-5xl font-black uppercase text-transparent drop-shadow-lg sm:text-7xl">
              ОПЛАТАААА 💰
            </h2>

            <div className="flex gap-4 text-4xl">
              <span className="animate-spin">💰</span>
              <span className="animate-bounce">🤑</span>
              <span className="animate-spin">💎</span>
              <span className="animate-bounce">💵</span>
            </div>
          </div>
        );
      // return <Payment />;
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col items-center w-full h-full pt-8 px-8">
      <Stepper steps={steps} currentStepIndex={currentStepIndex} />

      {renderStep()}
    </div>
  );
}
