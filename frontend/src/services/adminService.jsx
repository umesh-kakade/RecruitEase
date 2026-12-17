import api from "./api";

export const getDashboard = () =>
    api.get("/admin/dashboard");

export const getHR = () =>
    api.get("/admin/hr");

export const createHR = (data) =>
    api.post("/admin/hr", data);

export const getCompanies = () =>
    api.get("/admin/companies");

export const addCompany = (data) =>
    api.post("/admin/companies", data);

// Update company
export const updateCompany = (id, data) =>
    api.put(`/admin/companies/${id}`, data);

// Delete company
export const deleteCompany = (id) =>
    api.delete(`/admin/companies/${id}`);

export const getJobs = () =>
    api.get("/admin/jobs");

export const getRecentActivity = async () => {
    const response = await api.get("/admin/recent-activity");
    return response.data;
};