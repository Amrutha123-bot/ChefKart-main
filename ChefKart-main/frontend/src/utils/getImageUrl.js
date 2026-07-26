export const getImageUrl = (image) => {
  if (!image) return null;

  // If it is a Render URL, convert it to localhost while developing
  if (image.includes("chefkart-api-90wb.onrender.com")) {
    const filename = image.split("/").pop();
    return `http://localhost:5000/uploads/dishes/${filename}`;
  }

  if (image.startsWith("http")) {
    return image;
  }

  return `http://localhost:5000/uploads/dishes/${image}`;
};