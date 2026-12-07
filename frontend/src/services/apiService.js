import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const getAuthHeaders = () => {
  const token = localStorage.getItem('nutriToken');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const getRecipes = async () => {
  const res = await axios.get(`${API_URL}/recipes`);
  return res.data;
};

export const createRecipe = async (recipeData) => {
  const res = await axios.post(`${API_URL}/recipes`, recipeData, {
    headers: getAuthHeaders()
  });
  return res.data;
};

export const updateRecipe = async (id, recipeData) => {
  const res = await axios.put(`${API_URL}/recipes/${id}`, recipeData, {
    headers: getAuthHeaders()
  });
  return res.data;
};

export const deleteRecipe = async (id) => {
  const res = await axios.delete(`${API_URL}/recipes/${id}`, {
    headers: getAuthHeaders()
  });
  return res.data;
};

export const loginUser = async (credentials) => {
  const res = await axios.post(`${API_URL}/auth/login`, credentials);
  return res.data;
};

export const registerUser = async (userData) => {
  const res = await axios.post(`${API_URL}/auth/register`, userData);
  return res.data;
};

export const getUsersList = async () => {
  const res = await axios.get(`${API_URL}/auth/users`, {
    headers: getAuthHeaders()
  });
  return res.data;
};

export const resetDatabase = async () => {
  const res = await axios.delete(`${API_URL}/db`);
  return res.data;
};

export const seedDatabaseApi = async () => {
  const res = await axios.post(`${API_URL}/db`);
  return res.data;
};