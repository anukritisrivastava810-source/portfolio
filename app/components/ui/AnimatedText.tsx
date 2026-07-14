"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

interface AnimatedTextProps {
  text: string;
  className?: string;
  type?: "words" | "chars" | "heading";
  delay?: number;
}

export default function AnimatedText({
  text,
  className = "",
  type = "words",
  delay = 0,
}: AnimatedTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: type === "chars" ? 0.02 : 0.05,
        delayChildren: delay,
      },
    },
  };

  const childVariants = {
    hidden: {
      y: "100%",
      opacity: 0,
      filter: "blur(4px)",
    },
    visible: {
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 100,
      },
    },
  };

  if (type === "heading") {
    return (
      <h1 className={`${className} overflow-hidden flex flex-wrap`}>
        <motion.span
          ref={ref}
          initial={{ y: "110%", opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: "110%", opacity: 0 }}
          transition={{ type: "spring", damping: 18, stiffness: 80, delay }}
          className="inline-block origin-bottom"
        >
          {text}
        </motion.span>
      </h1>
    );
  }

  const items = type === "chars" ? text.split("") : text.split(" ");

  return (
    <motion.span
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={`inline-flex flex-wrap ${className}`}
    >
      {items.map((item, idx) => (
        <span key={idx} className="overflow-hidden inline-block mr-[0.25em]">
          <motion.span
            variants={childVariants}
            className="inline-block origin-bottom-left"
          >
            {item === "" ? "\u00A0" : item}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
