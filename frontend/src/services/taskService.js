import axios from "axios";
import { getToken } from "./authService";

const API_URL = "http://127.0.0.1:5000/api/tasks";

const getHeaders = () => {
  const token = getToken();
  return {
    'Authorization': `Bearer ${token}`
  };
};

export const getTasks = () => axios.get(API_URL, { headers: getHeaders() });

export const getTask = (id) =>
  axios.get(`${API_URL}/${id}`, { headers: getHeaders() });

export const createTask = (task) =>
  axios.post(API_URL, task, { headers: getHeaders() });

export const updateTask = (id, task) =>
  axios.put(`${API_URL}/${id}`, task, { headers: getHeaders() });

export const deleteTask = (id) =>
  axios.delete(`${API_URL}/${id}`, { headers: getHeaders() });

export const updateStatus = (id, status) =>
  axios.patch(`${API_URL}/${id}/status`, {
    status,
  }, { headers: getHeaders() });