import axios from "axios";

const API = "http://localhost:5000/api/order";

export const addOrder = (data) => {
  return axios.post(`${API}/add`, data);
};

export const getOrders = () => {
  return axios.get(`${API}/all`);
};

export const updateOrder = (id, data) => {
  return axios.put(`${API}/update/${id}`, data);
};

export const deleteOrder = (id) => {
  return axios.delete(`${API}/delete/${id}`);
};