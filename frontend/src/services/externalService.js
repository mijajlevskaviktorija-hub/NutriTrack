import axios from 'axios';

export const fetchExternalNutrition = async (query) => {
  try {
    const res = await axios.get(`https://world.openfoodfacts.org/cgi/search.pl?search_terms=${query}&search_simple=1&action=process&json=1`);
    return res.data.products || [];
  } catch (error) {
    console.error('Грешка при повик на надворешен API:', error);
    return [];
  }
};