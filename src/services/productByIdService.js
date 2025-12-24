import axios from "axios";

const BASE_URL = "https://fakestoreapi.com/products";

export const getProductById = async (id) => {
  const response = await axios.get(`${BASE_URL}/${id}`);
  return response.data;
};
