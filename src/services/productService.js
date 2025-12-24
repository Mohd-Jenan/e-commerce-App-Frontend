import axios from "axios";
const API_URL = "https://fakestoreapi.com/products";

export const fetchProducts = async ({ limit = 5, sort = "asc" } = {}) => {
  const res = await axios.get(
    `${API_URL}?limit=${limit}&sort=${sort}`
  );

  localStorage.setItem("products", JSON.stringify(res.data));
  return res.data;
};

