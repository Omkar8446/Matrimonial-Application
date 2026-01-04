import { Box, Typography, TextField, Paper } from "@mui/material";

/**
 * Label ABOVE input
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

const BasicDetailsSection = ({ basicInfo, onChange }) => {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 2,
        border: "1px solid #e0d3d7",
        backgroundColor: "#fff",
      }}
    >
      {/* Section Header */}
      <Typography
        variant="subtitle1"
        sx={{
          fontWeight: 600,
          mb: 3,
          color: "#5b0c1f",
        }}
      >
        Basic Details
      </Typography>

      {/* Form Grid */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          columnGap: 4,
          rowGap: 3,
        }}
      >
        <FieldBlock label="First Name">
          <TextField
            size="small"
            fullWidth
            name="firstName"
            placeholder="Enter first name"
            value={basicInfo.firstName}
            onChange={onChange}
          />
        </FieldBlock>

        <FieldBlock label="Last Name">
          <TextField
            size="small"
            fullWidth
            name="lastName"
            placeholder="Enter last name"
            value={basicInfo.lastName}
            onChange={onChange}
          />
        </FieldBlock>

        <FieldBlock label="Age">
          <TextField
            size="small"
            type="number"
            fullWidth
            name="age"
            placeholder="Enter age"
            value={basicInfo.age}
            onChange={onChange}
          />
        </FieldBlock>

        <FieldBlock label="Email">
          <TextField
            size="small"
            type="email"
            fullWidth
            name="email"
            placeholder="Enter email address"
            value={basicInfo.email}
            onChange={onChange}
          />
        </FieldBlock>

        <FieldBlock label="Phone Number">
          <TextField
            size="small"
            fullWidth
            name="phoneNumber"
            placeholder="Enter phone number"
            value={basicInfo.phoneNumber}
            onChange={onChange}
          />
        </FieldBlock>
      </Box>
    </Paper>
  );
};

export default BasicDetailsSection;
