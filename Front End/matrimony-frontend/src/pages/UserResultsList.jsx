import { Box, Typography } from "@mui/material";
import UserResultCard from "./UserResultCard";

const UserResultsList = ({ users }) => {
  if (!users.length) {
    return (
      <Typography align="center" sx={{ mt: 4 }}>
        No users found
      </Typography>
    );
  }

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, 1fr)",
          md: "repeat(3, 1fr)",
        },
        gap: 3,
        mt: 4,
      }}
    >
      {users.map((user) => (
        <UserResultCard key={user.id} user={user} />
      ))}
    </Box>
  );
};

export default UserResultsList;
