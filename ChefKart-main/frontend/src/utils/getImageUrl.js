const API_BASE = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace("/api", "");

export const getImageUrl = (image) => {
  if (!image) return null;

  // Already a Cloudinary image
  if (image.includes("cloudinary.com")) {
    return image;
  }

  // Any old Render URL or any full URL
  if (image.startsWith("http")) {
    const filename = image.split("/").pop();
    return `${API_BASE}/uploads/dishes/${filename}`;
  }

  // Local filename stored in DB
  return `${API_BASE}/uploads/dishes/${image}`;
};