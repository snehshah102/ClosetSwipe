"use client";

import Image from "next/image";
import { useState } from "react";
import { fallbackImage } from "@/lib/demoImages";

interface SmartImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
}

export function SmartImage({ src, alt, width, height, className, priority = false }: SmartImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);

  return (
    <Image
      src={currentSrc}
      alt={alt}
      width={width}
      height={height}
      className={className}
      unoptimized
      loading={priority ? "eager" : "lazy"}
      onError={() => setCurrentSrc(fallbackImage)}
    />
  );
}
