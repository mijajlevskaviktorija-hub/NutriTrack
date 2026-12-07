import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const getRecipes = async () => {
  const res = await axios.get(`${API_URL}/recipes`);
  return res.data;
};

export const createRecipe = async (recipeData) => {
  const res = await axios.post(`${API_URL}/recipes`, recipeData);
  return res.data;
};

export const deleteRecipe = async (id) => {
  const res = await axios.delete(`${API_URL}/recipes/${id}`);
  return res.data;
};

export const loginUser = async (credentials) => {
  const res = await axios.post(`${API_URL}/auth/login`, credentials);
  return res.data;
};