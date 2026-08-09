import api from "./api";

// Add Customer
export const addUser = (data) => {
    return api.post("/user/add", data);
};

// Get Customers
export const getUsers = () => {
    return api.get("/user/all");
};

// Update Customer
export const updateUser = (id, data) => {
    return api.put(`/user/update/${id}`, data);
};

// Delete Customer
export const deleteUser = (id) => {
    return api.delete(`/user/delete/${id}`);
};