import React from "react";
import { TextField, InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

export default function SearchBar({ value, onChange }) {
  return (
    <TextField
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search todos..."
      size="small"
      fullWidth
      InputProps={{
        startAdornment: (
          <InputAdornment position="start" sx={{ flex: "0 0 auto" }}>
            <SearchIcon sx={{ color: "text.secondary" }} />
          </InputAdornment>
        ),
      }}
      variant="outlined"
      sx={{
        "& .MuiOutlinedInput-root": {
          borderRadius: "30px",
          backgroundColor: "rgba(255,255,255,0.15)",
          backdropFilter: "blur(6px)",
          border: "none",
          outline: "none",
          boxShadow: "0 2px 18px rgba(0,0,0,0.2)",
          display: "flex", 
          alignItems: "center",
        },
        "& fieldset": {
          border: "none",
        },
        input: {
          color: "inherit",
          flex: 1,  
        },
      }}
    />
  );
}
