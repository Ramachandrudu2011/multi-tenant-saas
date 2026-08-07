import axios from "axios";

const API = "http://localhost:5000/api/subscription";

export const addSubscription = (data) => {
  return axios.post(`${API}/add`, data);
};

export const getSubscriptions = () => {
  return axios.get(`${API}/all`);
};

export const updateSubscription = (id, data) => {
  return axios.put(`${API}/update/${id}`, data);
};

export const deleteSubscription = (id) => {
  return axios.delete(`${API}/delete/${id}`);
};