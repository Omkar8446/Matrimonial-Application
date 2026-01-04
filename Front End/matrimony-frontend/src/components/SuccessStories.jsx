import {
    Box,
    Typography,
    Paper,
    IconButton,
    Chip,
} from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import { useEffect, useState } from "react";
import bgCarousel from "../assets/images/bgCarousel.jpg";

const stories = [
    {
        names: "Amit & Neha",
        story:
            "We connected instantly. Our families matched, values aligned, and everything felt right.",
        year: "Married in 2023",
    },
    {
        names: "Rahul & Pooja",
        story:
            "What started as a simple conversation turned into a lifelong bond.",
        year: "Married in 2022",
    },
    {
        names: "Sanket & Priya",
        story:
            "We never imagined finding our soulmate online, but destiny had other plans.",
        year: "Married in 2024",
    },
];

const SuccessStories = () => {
    const [index, setIndex] = useState(0);

    const handleNext = () =>
        setIndex((prev) => (prev + 1) % stories.length);

    const handlePrev = () =>
        setIndex((prev) =>
            prev === 0 ? stories.length - 1 : prev - 1
        );

    useEffect(() => {
        const timer = setInterval(handleNext, 6000);
        return () => clearInterval(timer);
    }, []);

    const story = stories[index];

    return (
        <Box sx={{ mt: 8 }}>
            {/* Section Title */}
            <Typography
                variant="h4"
                sx={{
                    mb: 4,
                    color: "#5b0c1f",
                    fontWeight: 600,
                    textAlign: "center",
                }}
            >
                Success Stories
            </Typography>

            <Box
                sx={{
                    position: "relative",
                    display: "flex",
                    justifyContent: "center",
                }}
            >
                {/* Left Arrow */}
                <IconButton
                    onClick={handlePrev}
                    sx={{
                        position: "absolute",
                        left: { xs: 0, md: -30 },
                        top: "50%",
                        transform: "translateY(-50%)",
                        zIndex: 2,
                        backgroundColor: "rgba(255,255,255,0.9)",
                        "&:hover": { backgroundColor: "#fff" },
                    }}
                >
                    <ArrowBackIosNewIcon />
                </IconButton>

                {/* MAIN CARD */}
                {/* MAIN CARD */}
                <Paper
                    elevation={6}
                    sx={{
                        position: "relative",
                        width: { xs: "100%", md: "85%" },
                        minHeight: { xs: 280, md: 380 }, // slightly taller
                        borderRadius: 5,
                        overflow: "hidden",
                        backgroundImage: `url(${bgCarousel})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    }}
                >
                    {/* OVERLAY */}
                    <Box
                        sx={{
                            position: "absolute",
                            inset: 0,
                            background:
                                "linear-gradient(135deg, rgba(91,12,31,0.88), rgba(155,53,75,0.88))",
                        }}
                    />

                    {/* CONTENT */}
                    <Box
                        sx={{
                            position: "relative",
                            zIndex: 1,
                            color: "#fff",
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",   // ✅ true vertical centering
                            alignItems: "center",
                            textAlign: "center",
                            px: { xs: 3, md: 6 },
                            gap: 2,                     // ✅ consistent spacing
                        }}
                    >
                        {/* Bigger & Higher Married Chip */}
                        <Chip
                            label={story.year}
                            sx={{
                                mb: 1,
                                px: 4,
                                py: 2,
                                fontSize: "1.05rem",       // ✅ bigger
                                fontWeight: 700,
                                backgroundColor: "rgba(255,255,255,0.28)",
                                color: "#fff",
                                transform: "translateY(-12px)", // ✅ moves it UP
                            }}
                        />

                        <Typography variant="h3" sx={{ fontWeight: 600 }}>
                            {story.names}
                        </Typography>

                        <FormatQuoteIcon
                            sx={{
                                fontSize: 44,
                                opacity: 0.6,
                                mt: 1,
                            }}
                        />

                        <Typography
                            variant="h5"
                            sx={{
                                fontStyle: "italic",
                                fontWeight: 400,
                                lineHeight: 1.6,
                                maxWidth: 900,
                            }}
                        >
                            “{story.story}”
                        </Typography>
                    </Box>
                </Paper>


                {/* Right Arrow */}
                <IconButton
                    onClick={handleNext}
                    sx={{
                        position: "absolute",
                        right: { xs: 0, md: -30 },
                        top: "50%",
                        transform: "translateY(-50%)",
                        zIndex: 2,
                        backgroundColor: "rgba(255,255,255,0.9)",
                        "&:hover": { backgroundColor: "#fff" },
                    }}
                >
                    <ArrowForwardIosIcon />
                </IconButton>
            </Box>
        </Box>
    );
};

export default SuccessStories;
