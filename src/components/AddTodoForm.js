import React from "react";
import { useForm } from "react-hook-form";
import {
  Box,
  Button,
  TextField,
  MenuItem,
  Stack,
  Paper,
  Typography
} from "@mui/material";

export default function AddTodoForm({ onAdd, categories }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const today = new Date().toISOString().split("T")[0];

  const onSubmit = data => {
    onAdd({ title: data.title, category: data.category, dueDate: data.dueDate });
    reset();
  };

  return (
    <Paper
      elevation={6}
      sx={{
        p: 4,
        borderRadius: 10, 
        mb: 3,
        backgroundColor: theme => theme.palette.background.paper,
        boxShadow: "0px 6px 20px rgba(0,0,0,0.1)",
      }}
    >   
    <Box textAlign="center">
      <Typography
        sx={{
          fontFamily: "Poppins, sans-serif",
          fontWeight: 600,
          mb: 2,
          display: "inline-block",
          position: "relative",
          "&::after": {
            content: '""',
            display: "block",
            width: "40%",                  
            height: "2px",                 
            backgroundColor: "primary.main",
            margin: "4px auto 0",          
            borderRadius: "2px",           
          },
          }}
          variant="h5"
          gutterBottom
        >
        Add a New Task
      </Typography>
    </Box>

  <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
    <Stack spacing={3}>
      <TextField
        {...register("title", { required: "Todo is required" })}
        label="New Todo"
        variant="outlined"
        fullWidth
        error={!!errors.title}
        helperText={errors.title?.message}
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: "30px",     
          },
        }}
      />

      <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
        <TextField
          select
          {...register("category")}
          defaultValue="General"
          label="Category"
          variant="outlined"
          fullWidth
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "30px",
            },
          }}
        >
          {categories.map((c) => (
            <MenuItem key={c} value={c}>
              {c}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          {...register("dueDate")}
          type="date"
          label="Due Date"
          variant="outlined"
          InputLabelProps={{ shrink: true }}
          inputProps={{ min: today }}
          fullWidth
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "30px",
            },
          }}
        />

        <Button
          type="submit"
          variant="contained"
          sx={{
            fontFamily: "Poppins, sans-serif",
            textTransform: "none",
            px: 4,
            borderRadius: "30px",
            border: (theme) => `1px solid ${theme.palette.primary.main}`,
            backgroundColor: (theme) => theme.palette.primary.main,
            color: (theme) =>
              theme.palette.getContrastText(theme.palette.primary.main),
            transition: "all 0.3s ease",
            "&:hover": {
              backgroundColor: (theme) =>
                theme.palette.mode === "light" ? "#333333" : "#dddddd",
            },
          }}
        >
          Add
        </Button>
      </Stack>
    </Stack>
  </Box>
</Paper>

  );
}
