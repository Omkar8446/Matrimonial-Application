import { Box, Typography } from "@mui/material";
import { useLocation } from "react-router-dom";
import UserResultsList from "./UserResultsList";

const SearchResultsPage = () => {
  const location = useLocation();

  const users = location.state?.users || [];
  const filters = location.state?.filters || {};

  console.log("📦 Search page users:", users);
  console.log("🎯 Search page filters:", filters);
  console.log("🧪 First user photoUrl:", users?.[0]?.photoUrl);

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5" fontWeight={600} mb={3}>
        Search Results ({users.length})
      </Typography>

      <UserResultsList users={users} />
    </Box>
  );
};

export default SearchResultsPage;
