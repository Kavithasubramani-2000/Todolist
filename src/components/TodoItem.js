import React from "react";
import { Checkbox, IconButton, ListItem, ListItemText, Stack, Typography } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <ListItem
        divider
        secondaryAction={
          <IconButton edge="end" color="error" onClick={() => onDelete(todo.id)}>
            <DeleteIcon />
          </IconButton>
        }
      >
  <Checkbox
    checked={todo.completed}
    onChange={() => onToggle(todo.id)}
    icon={<RadioButtonUncheckedIcon />}
    checkedIcon={<CheckCircleIcon />}
  />

  <Stack spacing={0.5}>
    <ListItemText
      primary={
        <Typography
          variant="subtitle1"
          sx={{
            textDecoration: todo.completed ? "line-through" : "none",
            color: todo.completed ? "text.disabled" : "text.primary",
            transition: "color 0.3s",
          }}
        >
          {todo.title}
        </Typography>
      }
      secondary={
        <>
          <Typography
            variant="caption"
            color={todo.completed ? "text.disabled" : "text.secondary"}
          >
            {todo.category}
          </Typography>{" "}
          /{" "}
          {todo.dueDate && (
            <Typography
              variant="caption"
              color={todo.completed ? "text.disabled" : "error"}
            >
              Due: {new Date(todo.dueDate).toLocaleDateString()}
            </Typography>
          )}
        </>
      }
    />
  </Stack>
</ListItem>

  );
}
