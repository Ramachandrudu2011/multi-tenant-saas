import api from "./api";

export const addProduct = (data) => {
    return api.post("/product/add", data);
};

export const getProducts = () => {
    return api.get("/product/all");
};

export const updateProduct = (id, data) => {
    return api.put(`/product/update/${id}`, data);
};

export const deleteProduct = (id) => {
    return api.delete(`/product/delete/${id}`);
};
// ================= Customer Store =================

export const getStoreProducts = () => {
    return api.get("/product/store");
};