import { Box, Typography, Paper, CircularProgress } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import {useState, useEffect} from "react"
const ProfileSection = () => {

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const userId = useSelector((state) => state.auth.userId);
  console.log(userId);
  const profileCompletion = 65; // mock for now

  const handleRedirect = () => {
    navigate("/profile"); // 👈 redirect to form page
  };
  useEffect(() => {
    if (!userId) {
      setError("User not logged in");
      setLoading(false);
      return;
    }

    const fetchProfile = async () => {
      try {
        const data = await getUserProfile(userId);
        setProfile(data);
      } catch (err) {
        setError("Failed to load profile");
      } finally {
        setLoading(false);
      }
    }; 
    fetchProfile();
  }, [userId]);
  return (
    <Paper
      elevation={1}
      onClick={handleRedirect}
      sx={{
        p: 3,
        display: "flex",
        alignItems: "center",
        gap: 4,
        borderRadius: 3,
        border: "1px solid #e7c2ca",
        cursor: "pointer",                 // 👈 important
        transition: "all 0.2s ease",
        "&:hover": {
          boxShadow: 3,
          transform: "translateY(-2px)",   // 👈 subtle hover
          backgroundColor: "#fbf0f3",
        },
      }}
    >
      {/* Progress Circle */}
      <Box sx={{ position: "relative", display: "inline-flex" }}>
        <CircularProgress
          variant="determinate"
          value={profileCompletion}
          size={90}
          thickness={5}
          sx={{ color: "#9b354b" }}
        />
        <Box
          sx={{
            top: 0,
            left: 0,
            bottom: 0,
            right: 0,
            position: "absolute",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Typography variant="h6" sx={{ color: "#5b0c1f" }}>
            {profileCompletion}%
          </Typography>
        </Box>
      </Box>

      {/* Text */}
      <Box>
        <Typography variant="h6" sx={{ color: "#5b0c1f" }}>
          Profile Completion
        </Typography>
        <Typography variant="body2" sx={{ color: "#6f2a38" }}>
          Click to complete your profile
        </Typography>
      </Box>
    </Paper>
  );
};

export default ProfileSection;
