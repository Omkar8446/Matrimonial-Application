import {
  Typography,
  Paper,
  Grid,
  TextField,
  MenuItem,
  Button,
} from "@mui/material";
import { useState } from "react";

const FilterSection = ({ onSearch }) => {
  const [filters, setFilters] = useState({
    minAge: "",
    maxAge: "",
    gender: "",
    caste: "",
    manglik: "",
  });

  const handleChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  const handleSearch = () => {
    console.log("🔍 Sending filters from FilterSection:", filters);
    onSearch(filters); // ✅ ONLY THIS
  };

  return (
    <Paper
      elevation={1}
      sx={{
        p: 4,
        borderRadius: 3,
        border: "1px solid #e7c2ca",
      }}
    >
      <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
        Find Matches
      </Typography>

      <Grid container spacing={3} alignItems="center">
        {/* Min Age */}
        <Grid item xs={12} sm={6} md={2}>
          <TextField
            label="Min Age"
            name="minAge"
            type="number"
            fullWidth
            value={filters.minAge}
            onChange={handleChange}
          />
        </Grid>

        {/* Max Age */}
        <Grid item xs={12} sm={6} md={2}>
          <TextField
            label="Max Age"
            name="maxAge"
            type="number"
            fullWidth
            value={filters.maxAge}
            onChange={handleChange}
          />
        </Grid>

        {/* Gender */}
        <Grid item xs={12} sm={6} md={3}>
          <TextField
            select
            label="Gender"
            name="gender"
            fullWidth
            value={filters.gender}
            onChange={handleChange}
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="Male">Male</MenuItem>
            <MenuItem value="Female">Female</MenuItem>
          </TextField>
        </Grid>

        {/* Caste */}
        <Grid item xs={12} sm={6} md={2}>
          <TextField
            label="Caste"
            name="caste"
            fullWidth
            value={filters.caste}
            onChange={handleChange}
          />
        </Grid>

        {/* Manglik */}
        <Grid item xs={12} sm={6} md={3}>
          <TextField
            select
            label="Manglik"
            name="manglik"
            fullWidth
            value={filters.manglik}
            onChange={handleChange}
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="No">No</MenuItem>
            <MenuItem value="Yes">Yes</MenuItem>
          </TextField>
        </Grid>

        {/* Search Button */}
        <Grid item xs={12}>
          <Button
            variant="contained"
            size="large"
            sx={{
              px: 6,
              backgroundColor: "#9b354b",
              "&:hover": { backgroundColor: "#7a2739" },
            }}
            onClick={handleSearch}
          >
            Search Matches
          </Button>
        </Grid>
      </Grid>
    </Paper>
  );
};

export default FilterSection;
