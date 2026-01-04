import { Box, Typography, TextField, MenuItem, Button } from "@mui/material";
import { useState } from 'react';
import bgRegister from '../assets/images/bgRegister.jpg'
import { registerUser } from "../services/AuthService";
import { useNavigate } from "react-router-dom";

const Register = () => {
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
        phoneNumber: "",
        gender: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }
    const navigate = useNavigate();
  
    // Logic Here
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            alert("Passwords do not Match");
            return;
        }

        const payload = {
            username: formData.username,
            email: formData.email,
            password: formData.password,
            phoneNumber: formData.phoneNumber,
            gender: formData.gender,
        };

        try {
            const response = await registerUser(payload);
            alert(response.message); 
            navigate("/login");
        } catch (error) {
            alert(error.response?.data?.message || "Registration failed");
        }
    };



    return (
        <Box
            sx={{
                minHeight: "100vh",
                width: "100%",
                backgroundImage: `url(${bgRegister})`,
                backgroundRepeat: "no-repeat",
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
                    backgroundColor: "#ffffffff",
                    borderRadius: 3,
                    boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
                }}
            >
                <Typography variant="h5" textAlign="center">
                    Sign Up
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
                        label="Email"
                        name="email"
                        type="email"
                        margin="normal"
                        value={formData.email}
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
                    <TextField
                        fullWidth
                        label="Confirm Password"
                        name="confirmPassword"
                        type="password"
                        margin="normal"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        required
                    />


                    <TextField
                        fullWidth
                        label="Phone Number"
                        name="phoneNumber"
                        margin="normal"
                        value={formData.phoneNumber}
                        onChange={(e) => {
                            const value = e.target.value.replace(/\D/g, "");
                            if (value.length <= 10) {
                                setFormData({
                                    ...formData,
                                    phoneNumber: value,
                                });
                            }
                        }}

                        required
                    />
                    <TextField
                        select
                        label="Gender"
                        name="gender"
                        fullWidth
                        margin="normal"
                        value={formData.gender}
                        onChange={handleChange}
                        required
                    >
                        <MenuItem value="Male">Male</MenuItem>
                        <MenuItem value="Female">Female</MenuItem>
                    </TextField>

                    <Button type="submit" fullWidth variant="contained" sx={{ mt: 2 }}>
                        Register
                    </Button>
                </form>
            </Box>
        </Box>
    )
};

export default Register;
