import { Box } from "@mui/material";
import { useState } from "react";
import FilterSection from "../components/FilterSection";
import UserResultsList from "../components/UserResultsList";
import { mockUsers } from "../data/mockUsers";

const SearchPage = () => {
  const [results, setResults] = useState([]);

  const handleSearch = () => {
    // 🚀 SPIKE: show all users
    setResults(mockUsers);
  };

  return (
    <Box sx={{ p: 4 }}>
      <FilterSection onSearch={handleSearch} />
      <UserResultsList users={results} />
    </Box>
  );
};

export default SearchPage;
