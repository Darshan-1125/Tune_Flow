import axios from "axios";

const API = "http://localhost:5050/api/songs";

export const getSongs = async () => {
  const response = await axios.get(API);
  return response.data;
};

export const deleteSong = async (id) => {
    await axios.delete(
        `${API}/${id}`
    );
};

export const uploadSong = async (formData) => {
  const response = await axios.post(
    `${API}/upload`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};