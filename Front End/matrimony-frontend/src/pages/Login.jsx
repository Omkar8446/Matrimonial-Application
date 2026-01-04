import { Box, Typography, TextField, Button } from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../store/authSlice";
import { loginUser } from '../services/AuthService'
import bgRegister from "../assets/images/bgRegister.jpg";

const Login = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [error, setError] = useState("");

  const navigate = useNavigate();       
  const dispatch = useDispatch();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    console.log("Submit clicked");
    e.preventDefault();
    setError("");

    if (!formData.username || !formData.password) {
      setError("Username and password required");
      return;
    }

    try {
      //call to Backend
      const response = await loginUser({
        username: formData.username,
        password: formData.password,
      });
      console.log(response);
      // reponse will be a JSON Object 
      localStorage.setItem("token", response.token);

      //update redux Store
      dispatch(
        loginSuccess({
          userId: response.id,
          username: response.username,
          role: response.role,
        })
      );

      alert(response.message);

      navigate("/home");
    } catch {
  setError("Invalid username or password");
  alert("InValid Username or Password")
}
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        backgroundImage: `url(${bgRegister})`,
        backgroundSize: "cover",
        backgroundPosition: "top center",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Box
        sx={{
          width: 420,
          p: 4,
          backgroundColor: "#fff",
          borderRadius: 3,
          boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
        }}
      >
        <Typography variant="h5" textAlign="center">
          Login
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Username"
            name="username"
            margin="normal"
            value={formData.username}
            onChange={handleChange}
            required
          />

          <TextField
            fullWidth
            label="Password"
            name="password"
            type="password"
            margin="normal"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <Button type="submit" fullWidth variant="contained" sx={{ mt: 2 }}>
            Login
          </Button>
        </form>


      </Box>
    </Box>
  );
};

export default Login;
