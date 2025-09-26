import React from "react";
import { ToggleButtonGroup, ToggleButton } from "@mui/material";
import { styled } from "@mui/material/styles";

const StyledToggleButton = styled(ToggleButton)(({ theme }) => ({
        fontFamily: "Poppins, sans-serif",
        textTransform: "none",
        margin: "0 6px",
        borderRadius: "25px",
        padding: "6px 18px",
        border: `0.3px solid ${theme.palette.primary.main}`,
        backgroundColor: "transparent",
        outline: "none",
        color: theme.palette.text.primary,
        transition: "all 0.3s ease",
        "&.Mui-selected": {
          background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
          color: theme.palette.getContrastText(theme.palette.primary.main),
          boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
          border: "none",
        },
        "&.Mui-selected:hover": {
          background: `linear-gradient(45deg, ${theme.palette.primary.dark}, ${theme.palette.primary.main})`,
        },
  "&:hover": {
    backgroundColor:
      theme.palette.mode === "light"
        ? "rgba(0,0,0,0.05)"
        : "rgba(255,255,255,0.1)",
  },
}));

export default function CategoryFilter({ categories, value, onChange }) {
  return (
    <ToggleButtonGroup
      value={value}
      exclusive
      onChange={(_, v) => onChange(v || "all")}
      sx={{ 
        flexWrap: "wrap",
        display: "flex",
        justifyContent: "center",
        mt: 2,
      }}
    >
      {categories.map((c) => (
        <StyledToggleButton key={c} value={c}>
          {c.charAt(0).toUpperCase() + c.slice(1)}
        </StyledToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}
