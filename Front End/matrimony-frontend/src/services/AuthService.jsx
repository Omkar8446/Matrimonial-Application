import api from "../api/axios";

const urlToFile = async (url, filename) => {
  const res = await fetch(url);
  const blob = await res.blob();
  return new File([blob], filename, { type: blob.type });
};
 

export const registerUser = async (userData) => {
  const response = await api.post("/user/register", userData);
  return response.data;
};

export const loginUser= async (userData) =>{
  const response=await api.post("/user/login",userData);
  return response.data;
}

export const getUserProfile = async (id) => {
  const response = await api.get(`/user/profile/${id}`);
  return response.data;
};

export const updateUserProfile = async (payload) => {
  const response = await api.post(
    `/user/profile/save`,
    payload
  );
  return response.data;
};

export const uploadKundaliImage = async (userId, file) => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await api.post(
    `/media/upload/kundali/${userId}`,
    formData
  );

  return response.data.url;
};


export const uploadUserPhotos = async (userId, photos, hasProfilePhoto) => {
  const formData = new FormData();

  // 🔥 PHOTO 1 — MUST ALWAYS BE SENT
  if (photos[0]?.file instanceof File) {
    // User selected new photo1
    formData.append("photo1", photos[0].file);
  } else if (hasProfilePhoto && photos[0]?.url) {
    // User already has photo1 → re-upload old one
    const file = await urlToFile(
      photos[0].url,
      "photo1_existing.jpg"
    );
    formData.append("photo1", file);
  } else {
    // First-time user without photo1
    throw new Error("Profile Photo 1 is mandatory");
  }

  // Optional photos
  if (photos[1]?.file instanceof File) {
    formData.append("photo2", photos[1].file);
  }
  if (photos[2]?.file instanceof File) {
    formData.append("photo3", photos[2].file);
  }

  const response = await api.post(
    `/media/upload/profile/${userId}`,
    formData
  );

  return response.data;
};


export const searchUsers = async (filters) => {
  const params = {};

  if (filters.minAge) params.minAge = filters.minAge;
  if (filters.maxAge) params.maxAge = filters.maxAge;

 
  if (filters.gender) {
    params.gender =
      filters.gender.charAt(0).toUpperCase() +
      filters.gender.slice(1).toLowerCase();
  }

  if (filters.caste) params.caste = filters.caste;

  if (filters.manglik) {
    params.manglik =
      filters.manglik.charAt(0).toUpperCase() +
      filters.manglik.slice(1).toLowerCase();
  }

 console.log("📤 Sending params to backend:", params);

  const response = await api.get("/user/search/filter", { params });

  console.log("📥 Backend response data:", response.data);
  return response.data;
};

