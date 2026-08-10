import API from "./api";


export const getDashboardStats = () => {
    return API.get("/dashboard/stats");
};


// Tenant Dashboard Stats
export const getTenantDashboardStats = () => {
    return API.get("/dashboard/tenant-stats");
};