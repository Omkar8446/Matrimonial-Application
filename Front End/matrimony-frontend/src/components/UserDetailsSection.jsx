import { Box, Typography, Paper, TextField } from "@mui/material";

/**
 * Label ABOVE input (reused pattern)
 */
const FieldBlock = ({ label, children }) => (
  <Box sx={{ width: "100%" }}>
    <Typography
      sx={{
        fontWeight: 500,
        mb: 0.5,
        pl: 0.5,
      }}
    >
      {label}
    </Typography>
    {children}
  </Box>
);

const UserDetailsSection = ({ userDetails, setUserDetails }) => {
  const handleChange = (e) => {
    setUserDetails({
      ...userDetails,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <Paper
      elevation={3}
      sx={{
        p: 3,
        borderRadius: 3,
        mb: 4,
      }}
    >
      <Typography
        variant="h6"
        sx={{ fontWeight: 600, mb: 3 }}
      >
        User Details
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
          gap: 2,
        }}
      >
        <FieldBlock label="City">
          <TextField
            name="city"
            value={userDetails.city}
            onChange={handleChange}
            fullWidth
            size="small"
          />
        </FieldBlock>

        <FieldBlock label="State">
          <TextField
            name="state"
            value={userDetails.state}
            onChange={handleChange}
            fullWidth
            size="small"
          />
        </FieldBlock>

        <FieldBlock label="Date of Birth">
          <TextField
            type="date"
            name="dateOfBirth"
            value={userDetails.dateOfBirth}
            onChange={handleChange}
            fullWidth
            size="small"
            InputLabelProps={{ shrink: true }}
          />
        </FieldBlock>

        <FieldBlock label="Height (cm)">
          <TextField
            type="number"
            name="height"
            value={userDetails.height}
            onChange={handleChange}
            fullWidth
            size="small"
          />
        </FieldBlock>

        <FieldBlock label="Weight (kg)">
          <TextField
            type="number"
            name="weight"
            value={userDetails.weight}
            onChange={handleChange}
            fullWidth
            size="small"
          />
        </FieldBlock>

        <FieldBlock label="Blood Group">
          <TextField
            name="bloodType"
            value={userDetails.bloodType}
            onChange={handleChange}
            fullWidth
            size="small"
          />
        </FieldBlock>

        <FieldBlock label="Father's Name">
          <TextField
            name="fatherName"
            value={userDetails.fatherName}
            onChange={handleChange}
            fullWidth
            size="small"
          />
        </FieldBlock>

        <FieldBlock label="Father's Phone Number">
          <TextField
            name="fatherNumber"
            value={userDetails.fatherNumber}
            onChange={handleChange}
            fullWidth
            size="small"
          />
        </FieldBlock>

        <FieldBlock label="Mother's Name">
          <TextField
            name="motherName"
            value={userDetails.motherName}
            onChange={handleChange}
            fullWidth
            size="small"
          />
        </FieldBlock>

        <FieldBlock label="Mother's Phone Number">
          <TextField
            name="motherNumber"
            value={userDetails.motherNumber}
            onChange={handleChange}
            fullWidth
            size="small"
          />
        </FieldBlock>
      </Box>
    </Paper>
  );
};

export default UserDetailsSection;
