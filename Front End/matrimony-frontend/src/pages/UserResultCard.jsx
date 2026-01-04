import {
  Card,
  CardContent,
  Typography,
  Avatar,
  Box,
  Divider,
  Button,
  Chip,
} from "@mui/material";

const UserResultCard = ({ user }) => {
  const isManglik = user.manglik === "Yes";

  return (
    <Card
      elevation={2}
      sx={{
        borderRadius: 3,
        transition: "0.2s",
        "&:hover": {
          boxShadow: 5,
        },
      }}
    >
      <CardContent sx={{ p: 2 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          
          {/* LEFT: Profile Image */}
          <Avatar
            src={user.photoUrl || ""}
            alt={`${user.firstName} ${user.lastName}`}
            sx={{
              width: 90,
              height: 90,
              flexShrink: 0,
              bgcolor: "#eee",
            }}
            imgProps={{
              onError: (e) => {
                console.error("❌ Image load failed:", user.photoUrl);
                e.target.src = "/default-avatar.png"; // optional fallback
              },
            }}
          />

          {/* RIGHT: User Info */}
          <Box sx={{ flex: 1 }}>
            <Typography fontWeight={600} variant="subtitle1">
              {user.firstName} {user.lastName}
            </Typography>

            <Typography variant="body2" color="text.secondary">
              {user.gender} • {user.age} yrs • {user.city}
            </Typography>

            <Divider sx={{ my: 0.8 }} />

            <Typography variant="body2">
              <strong>Caste:</strong> {user.caste}
            </Typography>

            <Box sx={{ mt: 0.5 }}>
              <Chip
                label={`Manglik: ${user.manglik}`}
                size="small"
                color={isManglik ? "error" : "success"}
                variant="outlined"
              />
            </Box>
          </Box>

          {/* ACTION */}
          <Box>
            <Button
              variant="outlined"
              size="small"
              sx={{
                borderColor: "#9b354b",
                color: "#9b354b",
                minWidth: 90,
                "&:hover": {
                  backgroundColor: "#9b354b",
                  color: "#fff",
                },
              }}
            >
              View
            </Button>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default UserResultCard;
