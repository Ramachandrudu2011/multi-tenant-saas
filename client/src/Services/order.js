import api from "./api";

// ================= Add Order =================

export const addOrder = (data) => {
    return api.post("/order/add", data);
};

// ================= Get All Orders =================

export const getMyOrders = () => {
    return api.get("/order/my-orders");
};

// ================= Get Orders =================

export const getOrders = () => {
    return api.get("/order/all");
};


// ================= Update Order =================

export const updateOrder = (id, data) => {
    return api.put(`/order/update/${id}`, data);
};


// ================= Delete Order =================

export const deleteOrder = (id) => {
    return api.delete(`/order/delete/${id}`);
};