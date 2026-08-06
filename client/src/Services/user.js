import axios from "axios";

const API = "http://localhost:5000/api/user";

export const addUser = (data) => {
  return axios.post(`${API}/add`, data);
};

export const getUsers = () => {
  return axios.get(`${API}/all`);
};

export const updateUser = (id, data) => {
  return axios.put(`${API}/update/${id}`, data);
};

export const deleteUser = (id) => {
  return axios.delete(`${API}/delete/${id}`);
};