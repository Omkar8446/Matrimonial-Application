import { Box, Typography, Grid, Link, Divider } from "@mui/material";

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        mt: 10,
        pt: 5,
        pb: 3,
        backgroundColor: "#5b0c1f",
        color: "#fff",
      }}
    >
      <Grid
        container
        spacing={4}
        sx={{
          maxWidth: 1200,
          mx: "auto",
          px: 3,
        }}
      >
        {/* Brand */}
        <Grid item xs={12} md={4} sx={{pl:10}}>
          <Typography
            variant="h6"
            sx={{ mb: 1.2, fontWeight: 600 }}
          >
            Matrimony
          </Typography>

          <Typography
    variant="body2"
    sx={{
      opacity: 0.85,
      lineHeight: 1.7,
      mb: 2,
      maxWidth: 420,
    }}
  >
    Helping you find meaningful and trusted life partners
    with respect for tradition and modern values.
  </Typography>

  <Typography
    variant="body2"
    sx={{ opacity: 0.85, lineHeight: 1.7,pb:1 }}
  >
    <strong>Contact Us</strong>
  </Typography>

  <Typography
    variant="body2"
    sx={{ opacity: 0.85,pb:0.5 }}
  >
    Email: omk123asd@gmail.com
  </Typography>

  <Typography
    variant="body2"
    sx={{ opacity: 0.85 }}
  >
    Phone: +91 9420763584
  </Typography>
        </Grid>

        {/* Quick Links */}
        <Grid item xs={12} md={4} sx={{ pr:13, pl:13}}>
          <Typography
            variant="subtitle1"
            sx={{ mb: 1.2, fontWeight: 500 }}
          >
            Quick Links
          </Typography>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5}}>
            <Link href="#" underline="hover" color="inherit">
              Home
            </Link>
            <Link href="#" underline="hover" color="inherit">
              Search Matches
            </Link>
            <Link href="#" underline="hover" color="inherit">
              Success Stories
            </Link>
            <Link href="#" underline="hover" color="inherit">
              Contact Us
            </Link>
          </Box>
        </Grid>

        {/* Legal */}
        <Grid item xs={12} md={4}>
          <Typography
            variant="subtitle1"
            sx={{ mb: 1.2, fontWeight: 500 }}
          >
            Legal
          </Typography>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 0.6 }}>
            <Link href="#" underline="hover" color="inherit">
              Privacy Policy
            </Link>
            <Link href="#" underline="hover" color="inherit">
              Terms & Conditions
            </Link>
          </Box>
        </Grid>
      </Grid>

      <Divider
        sx={{
          my: 3,
          borderColor: "rgba(255,255,255,0.15)",
        }}
      />

      <Typography
        variant="body2"
        align="center"
        sx={{ opacity: 0.75 }}
      >
        © {new Date().getFullYear()} Matrimony. All rights reserved.
      </Typography>
    </Box>
  );
};

export default Footer;
