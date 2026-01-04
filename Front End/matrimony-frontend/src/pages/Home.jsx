import { Box, Typography, Paper, Grid } from "@mui/material";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import FilterSection from "../components/FilterSection";
import ProfileSection from "../components/ProfileSection";
import LikesStats from "../components/LikeStatus";
import SuccessStories from "../components/SuccessStories";
import Footer from "../components/FooterSection";

import { searchUsers } from "../services/AuthService";

const Home = () => {
  const { username } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  // temporary stats
  const likedByMe = 12;
  const likedMe = 5;

  // 🔥 BACKEND FILTER SEARCH
  const handleSearch = async (filters) => {
    try {
      console.log("🏠 Home received filters:", filters);

      // ✅ Call backend filter API
      const users = await searchUsers(filters);

      // ✅ Navigate with backend-filtered users
      navigate("/search", {
        state: {
          users,
          filters,
        },
      });
    } catch (error) {
      console.error("❌ Error fetching users:", error);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#FBF4F6",
        p: 3,
      }}
    >
      {/* Welcome Section */}
      <Paper
        elevation={3}
        sx={{
          p: 3,
          mb: 4,
          background: "linear-gradient(135deg, #9b354b, #c96a7d)",
          color: "white",
          borderRadius: 3,
        }}
      >
        <Typography variant="h4" gutterBottom>
          Welcome, {username}
        </Typography>
        <Typography variant="body1" sx={{ opacity: 0.9 }}>
          Complete your profile to get better matches.
        </Typography>
      </Paper>

      {/* PROFILE + LIKES */}
      <Grid container spacing={10}>
        <Grid item xs={12} md={7}>
          <ProfileSection />
        </Grid>

        <Grid item xs={12} md={5}>
          <LikesStats likedByMe={likedByMe} likedMe={likedMe} />
        </Grid>
      </Grid>

      {/* Filter Section */}
      <Box sx={{ pt: 4 }}>
        <FilterSection onSearch={handleSearch} />
      </Box>

      {/* Success Stories */}
      <Box sx={{ mt: 6 }}>
        <SuccessStories />
      </Box>

      <Footer />
    </Box>
  );
};

export default Home;
