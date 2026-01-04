import {
  Box,
  Typography,
  Paper,
  TextField,
  MenuItem,
  Button,
} from "@mui/material";

const FieldBlock = ({ label, children }) => (
  <Box sx={{ width: "100%" }}>
    <Typography sx={{ fontWeight: 500, mb: 0.5, pl: 0.5 }}>
      {label}
    </Typography>
    {children}
  </Box>
);

const KundaliDetailsSection = ({ kundaliDetails, setKundaliDetails }) => {
  const handleChange = (e) => {
    setKundaliDetails({
      ...kundaliDetails,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setKundaliDetails({
      ...kundaliDetails,
      kundaliPhoto: file,
      kundaliPreview: URL.createObjectURL(file),
      kundaliPhotoUrl: null, // reset old URL
    });
  };

  return (
    <Paper elevation={3} sx={{ p: 3, borderRadius: 3, mb: 4 }}>
      <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
        Kundali Details
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
          gap: 2,
        }}
      >
        {[
          "caste",
          "subCaste",
          "gotra",
          "rashi",
          "nakshatra",
          "nadi",
          "gan",
          "birthPlace",
        ].map((field) => (
          <FieldBlock key={field} label={field}>
            <TextField
              name={field}
              value={kundaliDetails[field]}
              onChange={handleChange}
              fullWidth
              size="small"
            />
          </FieldBlock>
        ))}

        <FieldBlock label="Charan">
          <TextField
            type="number"
            name="Charan"
            value={kundaliDetails.charan}
            onChange={handleChange}
            fullWidth
            size="small"
          />
        </FieldBlock>

        <FieldBlock label="Manglik">
          <TextField
            select
            name="manglik"
            value={kundaliDetails.manglik}
            onChange={handleChange}
            fullWidth
            size="small"
          >
            <MenuItem value="Yes">Yes</MenuItem>
            <MenuItem value="No">No</MenuItem>
          </TextField>
        </FieldBlock>

        <FieldBlock label="Birth Time">
          <TextField
            type="time"
            name="birthTime"
            value={kundaliDetails.birthTime}
            onChange={handleChange}
            fullWidth
            size="small"
          />
        </FieldBlock>
      </Box>

      {/* IMAGE UPLOAD */}
      <Box sx={{ mt: 3 }}>
        <Typography sx={{ fontWeight: 500, mb: 1 }}>
          Upload Kundali Image
        </Typography>

        <Button variant="outlined" component="label">
          Upload Image
          <input
            type="file"
            hidden
            accept="image/*"
            onChange={handleImageUpload}
          />
        </Button>

        {kundaliDetails.kundaliPreview && (
          <Box
            sx={{
              mt: 2,
              width: 200,
              height: 200,
              borderRadius: 2,
              overflow: "hidden",
              border: "1px solid #ddd",
            }}
          >
            <img
              src={kundaliDetails.kundaliPreview}
              alt="Kundali Preview"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </Box>
        )}
      </Box>
    </Paper>
  );
};

export default KundaliDetailsSection;
