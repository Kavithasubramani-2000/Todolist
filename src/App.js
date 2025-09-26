import React, { useContext } from "react";
import { ThemeProvider, ThemeContext } from "./context/ThemeContext";
import useTodos from "./hooks/useTodos";
import TodoItem from "./components/TodoItem";
import AddTodoForm from "./components/AddTodoForm";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import {
  Container,
  Paper,
  Typography,
  Divider,
  List,
  Stack,
  Button,
  Box,
  Tooltip,
  IconButton,
} from "@mui/material";
import AutorenewIcon from "@mui/icons-material/Autorenew";

function AppContent() {
  const {
    todos,
    addTodo,
    toggleComplete,
    deleteTodo,
    filterStatus,
    setFilterStatus,
    categoryFilter,
    setCategoryFilter,
    searchTerm,
    setSearchTerm,
    categories,
  } = useTodos();

  const { themeName, setThemeName, toggleTheme } = useContext(ThemeContext);

  const themeColors = {
    light: "#ffffff",
    dark: "#000000",
    deepGreen: "#006400",
    maroon: "#800000",
    purple: "#6a0dad",
  };

  return (
    <Container maxWidth="md" sx={{ py: 5 }}>
      <Paper sx={{ p: 3 }}>
        {/* Header */}
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h5" sx={{ fontWeight: '600' }}>TODO LIST</Typography>

          {/* Theme selectors */}
          <Stack direction="row" spacing={1} alignItems="center">
            {Object.entries(themeColors).map(([name, color]) => (
              <Tooltip key={name} title={name.charAt(0).toUpperCase() + name.slice(1)}>
                <Box
                  onClick={() => setThemeName(name)}
                  sx={{
                    width: 25,
                    height: 25,
                    borderRadius: "50%",
                    bgcolor: color,
                    cursor: "pointer",
                    border:
                      themeName === name
                        ? "2px solid black"
                        : name === "light"
                        ? "1px solid #ccc"
                        : "2px solid transparent",
                    transition: "0.2s",
                    "&:hover": {
                      transform: "scale(1.2)",
                    },
                  }}
                />
              </Tooltip>
            ))}

            <Tooltip title="Cycle Themes">
              <IconButton onClick={toggleTheme} color="inherit">
                <AutorenewIcon />
              </IconButton>
            </Tooltip>
          </Stack>
        </Stack>

        {/* Add Todo Form */}
        <AddTodoForm onAdd={addTodo} categories={categories.filter((c) => c !== "all")} />

        {/* Search and Filter Buttons Side-by-Side */}
        <Box sx={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 2, my: 2 }}>
          {/* Search Bar */}
          <Box sx={{ flexGrow: 1, minWidth: "250px" }}>
            <SearchBar value={searchTerm} onChange={setSearchTerm} />
          </Box>

          {/* Filter Buttons */}
          <Stack direction="row" spacing={1}>
            {["all", "active", "completed"].map((status) => (
              <Button
                key={status}
                onClick={() => setFilterStatus(status)}
                variant={filterStatus === status ? "contained" : "outlined"}
                sx={(theme) => ({
                  textTransform: "none",
                  borderRadius: "25px",
                  px: 3,
                  fontFamily: "Poppins, sans-serif",
                  fontWeight: 500,
                  border:
                    filterStatus === status
                      ? "none"
                      : `1px solid ${theme.palette.divider}`,
                  background:
                    filterStatus === status
                      ? `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`
                      : "transparent",
                  color:
                    filterStatus === status
                      ? theme.palette.getContrastText(theme.palette.primary.main)
                      : theme.palette.text.primary,
                  boxShadow:
                    filterStatus === status
                      ? "0px 4px 12px rgba(0,0,0,0.15)"
                      : "none",
                  "&:hover": {
                    background:
                      filterStatus === status
                        ? `linear-gradient(45deg, ${theme.palette.primary.dark}, ${theme.palette.primary.main})`
                        : theme.palette.action.hover,
                  },
                })}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </Button>
            ))}
          </Stack>
        </Box>

        {/* Category Filter */}
        <CategoryFilter categories={categories} value={categoryFilter} onChange={setCategoryFilter} />

        <Divider sx={{ my: 2 }} />

        {/* Todo List */}
        <List>
          {todos.length === 0 ? (
            <Typography>No todos found</Typography>
          ) : (
            todos.map((t) => (
              <TodoItem key={t.id} todo={t} onToggle={toggleComplete} onDelete={deleteTodo} />
            ))
          )}
        </List>
      </Paper>
    </Container>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
