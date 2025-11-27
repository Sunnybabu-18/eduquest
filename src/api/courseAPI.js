import axios from "axios";

export const API_URL = "http://localhost:5000/courses";

// GET ALL
export const getCourses = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

// GET ONE BY ID
export const getCourseById = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

// CREATE
export const addCourse = async (course) => {
  const response = await axios.post(API_URL, course);
  return response.data;
};

// UPDATE
export const updateCourse = async (id, updatedCourse) => {
  const response = await axios.put(`${API_URL}/${id}`, updatedCourse);
  return response.data;
};

// DELETE
export const deleteCourse = async (id) => {
  await axios.delete(`${API_URL}/${id}`);
};