import {
  Box,
  Typography,
  Paper,
  Button,
  IconButton,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

const UserPhotoSection = ({ photos, setPhotos }) => {

  const handleUpload = (index, file) => {
  if (!file) return;

  const updated = [...photos];

  updated[index] = {
    file: file,                         // ✅ real file
    preview: URL.createObjectURL(file), // preview
    url: photos[index]?.url || null,    // keep old URL
  };

  setPhotos(updated);
};


  const removePhoto = (index) => {
    const updated = [...photos];
    updated[index] = {
      file: null,
      preview: null,
      url: null,
    };
    setPhotos(updated);
  };

  return (
    <Paper elevation={3} sx={{ p: 3, borderRadius: 3, mb: 4 }}>
      <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
        Profile Photos
      </Typography>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Upload up to 3 photos (Photo 1 is main profile photo)
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
          gap: 2,
        }}
      >
        {[0, 1, 2].map((index) => (
          <Box
            key={index}
            sx={{
              border: "1px dashed #ccc",
              borderRadius: 2,
              height: 220,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              backgroundColor: "#fafafa",
            }}
          >
            {photos[index]?.preview || photos[index]?.url ? (
              <>
                <img
                  src={photos[index].preview || photos[index].url}
                  alt={`Photo ${index + 1}`}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    borderRadius: 8,
                  }}
                />

                <IconButton
                  size="small"
                  onClick={() => removePhoto(index)}
                  sx={{
                    position: "absolute",
                    top: 6,
                    right: 6,
                    backgroundColor: "rgba(0,0,0,0.6)",
                    color: "#fff",
                    "&:hover": {
                      backgroundColor: "rgba(0,0,0,0.8)",
                    },
                  }}
                >
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </>
            ) : (
              <Button component="label" variant="outlined">
                Upload Photo {index + 1}
                <input
                  type="file"
                  hidden
                  accept="image/*"
                  onChange={(e) =>
                    handleUpload(index, e.target.files[0])
                  }
                />
              </Button>
            )}
          </Box>
        ))}
      </Box>
    </Paper>
  );
};

export default UserPhotoSection;
