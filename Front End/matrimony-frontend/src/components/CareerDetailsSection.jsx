import { Box, Typography, Paper, TextField, MenuItem } from "@mui/material";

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

const CareerDetailsSection = ({ careerDetails, setCareerDetails }) => {
  const handleChange = (e) => {
    setCareerDetails({
      ...careerDetails,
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
        Career Details
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
          gap: 2,
        }}
      >
        <FieldBlock label="Highest Education">
          <TextField
            name="education"
            value={careerDetails.education}
            onChange={handleChange}
            fullWidth
            size="small"
          />
        </FieldBlock>

        <FieldBlock label="Occupation">
          <TextField
            name="occupation"
            value={careerDetails.occupation}
            onChange={handleChange}
            fullWidth
            size="small"
          />
        </FieldBlock>

        <FieldBlock label="Job Type">
          <TextField
            select
            name="jobType"
            value={careerDetails.jobType}
            onChange={handleChange}
            fullWidth
            size="small"
          >
            <MenuItem value="PRIVATE">Private</MenuItem>
            <MenuItem value="GOVERNMENT">Government</MenuItem>
            <MenuItem value="BUSINESS">Business</MenuItem>
            <MenuItem value="SELF_EMPLOYED">Self Employed</MenuItem>
            <MenuItem value="OTHER">Other</MenuItem>
          </TextField>
        </FieldBlock>

        <FieldBlock label="Company Name">
          <TextField
            name="companyName"
            value={careerDetails.companyName}
            onChange={handleChange}
            fullWidth
            size="small"
          />
        </FieldBlock>

        <FieldBlock label="Annual Income (₹)">
          <TextField
            type="number"
            name="annualIncome"
            value={careerDetails.annualIncome}
            onChange={handleChange}
            fullWidth
            size="small"
          />
        </FieldBlock>

        <FieldBlock label="Work Location">
          <TextField
            name="workLocation"
            value={careerDetails.workLocation}
            onChange={handleChange}
            fullWidth
            size="small"
          />
        </FieldBlock>
      </Box>
    </Paper>
  );
};

export default CareerDetailsSection;
