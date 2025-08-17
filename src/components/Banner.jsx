import React from "react";
import { Box } from "@mui/material";

const Banner = ({ imageSrc, altText, href }) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{ display: "block", textDecoration: "none" }}
    >
      <Box
        sx={{
          width: "70%",
          maxWidth: 1000,
          margin: "80px auto 40px auto",
          borderRadius: 2,
          overflow: "hidden",
          boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#000",
          cursor: "pointer",
        }}
      >
        <img
          src={imageSrc}
          alt={altText || "Banner"}
          style={{
            width: "100%",
            height: "auto",
            objectFit: "contain",
            display: "block",
          }}
        />
      </Box>
    </a>
  );
};

export default Banner;
