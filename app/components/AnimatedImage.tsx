"use client";

import Image, { type ImageProps } from "next/image";
import { motion } from "framer-motion";
import React from "react";

export default function AnimatedImage(props: ImageProps) {
  const { className, fill, ...rest } = props as ImageProps & { className?: string };

  return (
    <motion.div
      whileHover={{ scale: 1.12 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      style={{ willChange: "transform" }}
      className={fill ? "absolute inset-0 w-full h-full overflow-hidden" : "relative overflow-hidden"}
    >
      <Image
        fill={fill}
        {...(rest as Omit<ImageProps, "fill">)}
        className={`${className ?? ""} transition-transform duration-1000 ease-out`}
      />
    </motion.div>
  );
}
