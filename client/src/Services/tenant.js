import axios from "axios";

const API = "http://localhost:5000/api/tenant";

export const addTenant = (data) => {
  return axios.post(`${API}/add`, data);
};

export const getTenants = () => {
  return axios.get(`${API}/all`);
};

export const updateTenant = (id, data) => {
  return axios.put(`${API}/update/${id}`, data);
};

export const deleteTenant = (id) => {
  return axios.delete(`${API}/delete/${id}`);
};

export const suspendTenant = (id) => {
    return axios.put(`${API}/suspend/${id}`);
};

export const activateTenant = (id) => {
    return axios.put(`${API}/activate/${id}`);
};