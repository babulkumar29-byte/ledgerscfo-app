import axios from "axios";

const API = "http://localhost:5000/api";

export const getClients = () => axios.get(`${API}/clients`);
export const getTasks = (clientId) => axios.get(`${API}/tasks/${clientId}`);
export const createTask = (data) => axios.post(`${API}/tasks`, data);
export const updateTask = (id, status) =>
  axios.put(`${API}/tasks/${id}`, { status });