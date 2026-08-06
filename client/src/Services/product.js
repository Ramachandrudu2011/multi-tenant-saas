import axios from "axios";

const API = "http://localhost:5000/api/product";

export const addProduct = (data) => {
  return axios.post(`${API}/add`, data);
};

export const getProducts = () => {
  return axios.get(`${API}/all`);
};

export const updateProduct = (id, data) => {
  return axios.put(`${API}/update/${id}`, data);
};

export const deleteProduct = (id) => {
  return axios.delete(`${API}/delete/${id}`);
};