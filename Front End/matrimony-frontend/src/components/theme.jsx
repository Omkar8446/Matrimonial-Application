import { createTheme } from "@mui/material";

const theme = createTheme({
  palette: {
    primary: {
      main: "#3f030b",    
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#FF9800",     
    },
    error: {
      main: "#D32F2F",
    },
    background: {
      default: "#FFF5F5",
    },
  },
});


export default theme;