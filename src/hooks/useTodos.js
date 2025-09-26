import { useState, useEffect, useCallback, useMemo } from "react";
import { v4 as uuidv4 } from "uuid";

const STORAGE_KEY = "enhanced-todos";

const defaultCategories = ["General", "Personal", "Work", "Shopping"];

export default function useTodos() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  const [filterStatus, setFilterStatus] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const addTodo = useCallback(({ title, category, dueDate }) => {
    setTodos(prev => [
      ...prev,
      { id: uuidv4(), title, category, dueDate, completed: false }
    ]);
  }, []);

  const toggleComplete = useCallback(id => {
    setTodos(prev =>
      prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }, []);

  const deleteTodo = useCallback(id => {
    setTodos(prev => prev.filter(t => t.id !== id));
  }, []);

  const filteredTodos = useMemo(() => {
    return todos
      .filter(t =>
        filterStatus === "all" ? true : filterStatus === "active" ? !t.completed : t.completed
      )
      .filter(t => (categoryFilter === "all" ? true : t.category === categoryFilter))
      .filter(t => t.title.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [todos, filterStatus, categoryFilter, searchTerm]);

  const categories = useMemo(() => {
    const set = new Set([...defaultCategories, ...todos.map(t => t.category)]);
    return ["all", ...Array.from(set)];
  }, [todos]);

  return {
    todos: filteredTodos,
    addTodo,
    toggleComplete,
    deleteTodo,
    filterStatus,
    setFilterStatus,
    categoryFilter,
    setCategoryFilter,
    searchTerm,
    setSearchTerm,
    categories
  };
}
