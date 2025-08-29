import React from "react";
import { motion } from "framer-motion";
import { Box } from "@mui/material";
import {
  Email,
  PointOfSale,
  PersonAdd,
  Traffic,
  TrendingUp,
  AttachMoney,
  Assessment,
  ShowChart,
} from "@mui/icons-material";

const FloatingBackground = () => {
  const floatingElements = [
    { icon: <Email />, size: 40, delay: 0 },
    { icon: <PointOfSale />, size: 35, delay: 0.2 },
    { icon: <PersonAdd />, size: 45, delay: 0.4 },
    { icon: <Traffic />, size: 30, delay: 0.6 },
    { icon: <TrendingUp />, size: 38, delay: 0.8 },
    { icon: <AttachMoney />, size: 42, delay: 1 },
    { icon: <Assessment />, size: 36, delay: 1.2 },
    { icon: <ShowChart />, size: 34, delay: 1.4 },
  ];

  return (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        pointerEvents: "none",
        zIndex: 0,
        overflow: "hidden",
      }}
    >
      {floatingElements.map((element, index) => (
        <motion.div
          key={index}
          style={{
            position: "absolute",
            opacity: 0.1,
            color: "primary.main",
          }}
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
          }}
          animate={{
            y: [
              Math.random() * window.innerHeight,
              Math.random() * window.innerHeight,
            ],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 10 + Math.random() * 10,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
            delay: element.delay,
          }}
        >
          {element.icon}
        </motion.div>
      ))}
    </Box>
  );
};

export default FloatingBackground; 