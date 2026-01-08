"use client";
import * as Icons from "lucide-react";
import { motion } from "motion/react";
import { CardImageCarousel } from "./carousel";
import { ImageLightbox } from "./lightbox";
import { Feature } from "@/models/feature.model";
import { Dispatch, SetStateAction, useState } from "react";
import { featureIcons } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function FeatureCard({
  feature,
  isLightboxOpen,
  setIsLightboxOpen,
  Icon,
}: {
  feature: Feature;
  isLightboxOpen: boolean;
  Icon: any;
  setIsLightboxOpen: Dispatch<SetStateAction<boolean>>;
}) {
  const [isHovered, setIsHovered] = useState(false);

  const [lightboxStartIndex, setLightboxStartIndex] = useState(0);
  //   const Icon = Icons[feature.icon as keyof typeof Icons] as any;

  const handleImageClick = (imageIndex: number) => {
    setLightboxStartIndex(imageIndex);
    setIsLightboxOpen(true);
  };

  return (
    <>
      <motion.div
        className="group h-full"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ y: -8 }}
        transition={{ duration: 0.3 }}
      >
        <div
          className={`bg-white overflow-hidden shadow-md transition-shadow duration-300 h-full flex flex-col ${
            isHovered ? "shadow-2xl" : ""
          }`}
        >
          {/* Image Carousel Container - Clickable */}
          <div className="relative h-72 overflow-hidden cursor-zoom-in">
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent z-20 pointer-events-none" />

            {/* Image Carousel */}
            <CardImageCarousel
              images={feature.images}
              isHovered={isHovered}
              onImageClick={handleImageClick}
            />

            {/* Icon Badge */}
            <div className="absolute top-4 left-4 z-20 pointer-events-none">
              <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center shadow-lg">
                <Icon className="w-7 h-7 text-white" strokeWidth={2} />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 flex-1 flex flex-col">
            <h3 className="mb-3 text-neutral-900">{feature.title}</h3>
            <p className="text-neutral-600 line-clamp-3">
              {feature.description}
            </p>
          </div>

          {/* Green Accent Line at Bottom */}
          <div
            className={`h-1 bg-primary transition-all duration-300 ${
              isHovered ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>
      </motion.div>

      {/* Lightbox Modal */}
      {isLightboxOpen && (
        <ImageLightbox
          images={feature.images}
          startIndex={lightboxStartIndex}
          onClose={() => setIsLightboxOpen(false)}
          title={feature.title}
        />
      )}
    </>
  );
}

export const FeatureSection = ({ features }: { features: Feature[] }) => {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  return (
    <section className="py-20  ">
      <div className="h-full relative overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-fixed bg-cover bg-center"
          style={{ backgroundImage: "url('/car.png')" }}
        />
        <div className="absolute inset-0 bg-black/30" />
        <div
          className={cn(
            "max-w-[1280px] relative py-12 px-4 mx-auto flex flex-col gap-10",
            isLightboxOpen ? "z-100" : "z-90"
          )}
        >
          {/* Section Header */}
          <div className="text-center mb-12">
            <h1 className="text-white text-5xl mt-10 font-semibold">
              Let's Your Adventure Begin
            </h1>
          </div>

          {/* Feature Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <FeatureCard
                Icon={featureIcons[i]}
                key={feature.id}
                isLightboxOpen={isLightboxOpen}
                setIsLightboxOpen={setIsLightboxOpen}
                feature={feature as any}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
