import React from "react";
import { motion } from "framer-motion";
import { Box, useTheme } from "@mui/material";

const AnimatedCard = ({ children, delay = 0 }) => {
  const theme = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: delay,
        ease: "easeOut",
      }}
      whileHover={{
        scale: 1.02,
        transition: { duration: 0.2 },
      }}
    >
      <Box
        sx={{
          backgroundColor: theme.palette.background.alt,
          borderRadius: "0.75rem",
          padding: "1rem",
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
          backdropFilter: "blur(10px)",
          border: `1px solid ${theme.palette.primary[200]}`,
          transition: "all 0.3s ease",
          "&:hover": {
            boxShadow: "0 8px 12px rgba(0, 0, 0, 0.15)",
            border: `1px solid ${theme.palette.primary[300]}`,
          },
        }}
      >
        {children}
      </Box>
    </motion.div>
  );
};

export default AnimatedCard; 