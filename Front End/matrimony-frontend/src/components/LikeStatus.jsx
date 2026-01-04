import { Grid, Paper, Typography } from "@mui/material";

const LikesStats = ({ likedByMe, likedMe }) => {
  return (
    <Grid container spacing={3}>
      
      {/* Profiles I Liked */}
      <Grid item xs={12} sm={6}>
        <Paper
          elevation={1}
          sx={{
            p: 3,
            borderRadius: 3,
            border: "1px solid #e7c2ca",
            textAlign: "center",
            cursor: "pointer",
            "&:hover": {
              backgroundColor: "#fbf0f3",
            },
          }}
        >
          <Typography
            variant="h4"
            sx={{ color: "#9b354b", fontWeight: 600 }}
          >
            {likedByMe}
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: "#5b0c1f" }}
          >
            Profiles I Liked
          </Typography>
        </Paper>
      </Grid>

      {/* Profiles Who Liked Me */}
      <Grid item xs={12} sm={6}>
        <Paper
          elevation={1}
          sx={{
            p: 3,
            borderRadius: 3,
            border: "1px solid #e7c2ca",
            textAlign: "center",
            cursor: "pointer",
            "&:hover": {
              backgroundColor: "#fbf0f3",
            },
          }}
        >
          <Typography
            variant="h4"
            sx={{ color: "#9b354b", fontWeight: 600 }}
          >
            {likedMe}
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: "#5b0c1f" }}
          >
            Profiles Who Liked Me
          </Typography>
        </Paper>
      </Grid>

    </Grid>
  );
};

export default LikesStats;
