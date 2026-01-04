import {
  Box,
  Typography,
  Paper,
  Button,
} from "@mui/material";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";

import {
  getUserProfile,
  updateUserProfile,
  uploadUserPhotos,
  uploadKundaliImage,
} from "../services/AuthService";

import BasicDetailsSection from "../components/BasicDetailsSection";
import UserDetailsSection from "../components/UserDetailsSection";
import CareerDetailsSection from "../components/CareerDetailsSection";
import KundaliDetailsSection from "../components/KundaliDetailsSection";
import UserPhotoSection from "../components/UserPhotoSection";

/* ================= UTILS ================= */

const normalizeNumber = (value) =>
  value === "" || value === null ? null : Number(value);

/* ================= COMPONENT ================= */

const ProfileForm = () => {
  const userId = useSelector((state) => state.auth.userId);

  const [hasProfilePhoto, setHasProfilePhoto] = useState(false);

  /* ================= STATE ================= */

  const [basicInfo, setBasicInfo] = useState({
    firstName: "",
    lastName: "",
    age: "",
    email: "",
    phoneNumber: "",
  });

  const [userDetails, setUserDetails] = useState({
    city: "",
    state: "",
    dateOfBirth: "",
    height: "",
    weight: "",
    fatherName: "",
    motherName: "",
    fatherNumber: "",
    motherNumber: "",
    bloodType: "",
  });

  const [careerDetails, setCareerDetails] = useState({
    education: "",
    occupation: "",
    jobType: "",
    companyName: "",
    annualIncome: "",
    workLocation: "",
  });

  const [kundaliDetails, setKundaliDetails] = useState({
    caste: "",
    subCaste: "",
    gotra: "",
    rashi: "",
    nakshatra: "",
    charan: "",
    nadi: "",
    gan: "",
    manglik: "",
    birthTime: "",
    birthPlace: "",
    kundaliPhotoUrl: null,
    kundaliPhoto: null,
    kundaliPreview: null,
  });

  const [userPhotos, setUserPhotos] = useState([
    { file: null, preview: null, url: null },
    { file: null, preview: null, url: null },
    { file: null, preview: null, url: null },
  ]);

  /* ================= FETCH PROFILE ================= */

  useEffect(() => {
    if (!userId) return;

    const fetchProfile = async () => {
      try {
        const data = await getUserProfile(userId);

        /* ===== BASIC INFO ===== */
        setBasicInfo({
          firstName: data.firstName ?? "",
          lastName: data.lastName ?? "",
          age: data.age ?? "",
          email: data.email ?? "",
          phoneNumber: data.phoneNumber ?? "",
        });

        /* ===== USER DETAILS ===== */
        if (data.userDetailsDto) {
          setUserDetails({ ...data.userDetailsDto });
        }

        /* ===== CAREER DETAILS ===== */
        if (data.careerDetailsDto) {
          setCareerDetails({ ...data.careerDetailsDto });
        }

        /* ===== KUNDALI DETAILS ===== */
        if (data.kundaliDetailsDto) {
          setKundaliDetails({
            ...data.kundaliDetailsDto,
            kundaliPhoto: null,
            kundaliPreview: data.kundaliDetailsDto.kundaliPhotoUrl ?? null,
          });
        }

        /* ===== USER PHOTOS ===== */
        if (Array.isArray(data.userMediaDto) && data.userMediaDto.length > 0) {
          setHasProfilePhoto(true);

          setUserPhotos([
            { file: null, preview: null, url: data.userMediaDto[0]?.photoUrl ?? null },
            { file: null, preview: null, url: data.userMediaDto[1]?.photoUrl ?? null },
            { file: null, preview: null, url: data.userMediaDto[2]?.photoUrl ?? null },
          ]);
        } else {
          setHasProfilePhoto(false);
          setUserPhotos([
            { file: null, preview: null, url: null },
            { file: null, preview: null, url: null },
            { file: null, preview: null, url: null },
          ]);
        }

      } catch (err) {
        console.error("Failed to fetch profile", err);
      }
    };

    fetchProfile();
  }, [userId]);

  /* ================= SAVE PROFILE ================= */

  const handleSave = async () => {
  try {
    if (!userId) {
      alert("User not logged in");
      return;
    }

    // Photo-1 required ONLY first time
    if (!hasProfilePhoto && !userPhotos[0]?.file) {
      alert("Profile Photo 1 is mandatory");
      return;
    }

    /* ===== 1️⃣ UPLOAD KUNDALI IMAGE (IF CHANGED) ===== */
    let uploadedKundaliUrl = kundaliDetails.kundaliPhotoUrl;

    if (kundaliDetails.kundaliPhoto instanceof File) {
      uploadedKundaliUrl = await uploadKundaliImage(
        userId,
        kundaliDetails.kundaliPhoto
      );
    }

    /* ===== 2️⃣ UPLOAD USER PHOTOS (ONLY CHANGED ONES) ===== */
    let uploadedPhotoUrls = {};

    if (userPhotos.some(p => p?.file instanceof File)) {
      uploadedPhotoUrls = await uploadUserPhotos(
        userId,
        userPhotos,
        hasProfilePhoto
      );
    }

    /* ===== 3️⃣ BUILD MEDIA LIST ===== */
    const mediaList = [];

    if (uploadedPhotoUrls.photo1 || userPhotos[0]?.url) {
      mediaList.push({
        photoUrl: uploadedPhotoUrls.photo1 ?? userPhotos[0].url,
      });
    }
    if (uploadedPhotoUrls.photo2 || userPhotos[1]?.url) {
      mediaList.push({
        photoUrl: uploadedPhotoUrls.photo2 ?? userPhotos[1].url,
      });
    }
    if (uploadedPhotoUrls.photo3 || userPhotos[2]?.url) {
      mediaList.push({
        photoUrl: uploadedPhotoUrls.photo3 ?? userPhotos[2].url,
      });
    }

    /* ===== 4️⃣ FINAL PAYLOAD ===== */
    const payload = {
      userId,
      email: basicInfo.email,
      phoneNumber: normalizeNumber(basicInfo.phoneNumber),

      userDetailsDto: {
        firstName: basicInfo.firstName,
        lastName: basicInfo.lastName,
        age: normalizeNumber(basicInfo.age),
        ...userDetails,
        height: normalizeNumber(userDetails.height),
        weight: normalizeNumber(userDetails.weight),
      },

      careerDetailsDto: {
        ...careerDetails,
      },

      // 🔥 IMPORTANT: override kundaliPhotoUrl explicitly
      kundaliDetailsDto: {
        ...kundaliDetails,
        charan: normalizeNumber(kundaliDetails.charan),
        kundaliPhotoUrl: uploadedKundaliUrl,
      },

      userMediaDto: mediaList,
    };

    await updateUserProfile(payload);
    alert("Profile updated successfully ✅");

  } catch (error) {
    console.error("Failed to update profile", error);
    alert("Profile update failed ❌");
  }
};

  /* ================= UI ================= */

  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "#FBF4F6", py: 5, px: 2 }}>
      <Paper sx={{ maxWidth: 900, mx: "auto", p: 5, borderRadius: 3 }}>
        <Typography variant="h4" fontWeight={600} mb={3}>
          Edit Profile
        </Typography>

        <BasicDetailsSection
          basicInfo={basicInfo}
          onChange={(e) =>
            setBasicInfo({ ...basicInfo, [e.target.name]: e.target.value })
          }
        />

        <UserDetailsSection
          userDetails={userDetails}
          setUserDetails={setUserDetails}
        />

        <CareerDetailsSection
          careerDetails={careerDetails}
          setCareerDetails={setCareerDetails}
        />

        <KundaliDetailsSection
          kundaliDetails={kundaliDetails}
          setKundaliDetails={setKundaliDetails}
        />

        <UserPhotoSection
          photos={userPhotos}
          setPhotos={setUserPhotos}
        />

        <Box mt={5} display="flex" justifyContent="center">
          <Button
            variant="contained"
            sx={{ px: 8, py: 1.5, fontWeight: 600 }}
            onClick={handleSave}
          >
            Save Profile
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default ProfileForm;
