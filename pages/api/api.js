import axios from 'axios';

const API_BASE = 'http://localhost:7017/api';

// Create an axios instance
const api = axios.create({
  baseURL: API_BASE,
  headers: {
    Accept: 'application/ld+json',
    'Content-Type': 'application/ld+json',
  },
});

// Helper to attach token
const withAuth = (token) => ({
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

// ================== JOBS ==================
export async function getJobs() {
  try {
    const res = await api.get('/jobs');
    return res.data;
  } catch (err) {
    throw new Error(err.response?.data?.detail || 'Failed to fetch jobs');
  }
}

export async function addJob(job) {
  try {
    const res = await api.post('/jobs', job);
    return res.data;
  } catch (err) {
    throw new Error(err.response?.data?.detail || 'Failed to add job');
  }
}

// ================== USER ==================

// Get info about current logged-in user
export async function getUserInfo(token) {
  try {
    const res = await api.post('/users/about_me', null, withAuth(token));
    return res.data;
  } catch (err) {
    throw new Error(err.response?.data?.detail || 'Failed to fetch user info');
  }
}

// Alias for clarity
export async function getCurrentUser(token) {
  return getUserInfo(token);
}

// Get all users (admin)
export async function getAllUsers(token) {
  try {
    const res = await api.get(
      '/users?order[id]=asc&order[createdAt]=asc&order[updatedAt]=asc&order[email]=asc',
      withAuth(token)
    );
    return res.data.member || [];
  } catch (err) {
    throw new Error(err.response?.data?.detail || 'Failed to fetch users');
  }
}

// Delete a user by ID
export async function deleteUser(token, id) {
  try {
    await api.delete(`/users/${id}`, withAuth(token));
    return true;
  } catch (err) {
    throw new Error(err.response?.data?.detail || 'Failed to delete user');
  }
}

// ================== AUTH ==================
export async function loginUser({ email, password }) {
  try {
    const res = await api.post('/users/auth', { email, password });
    return res.data; // returns accessToken and refreshToken
  } catch (err) {
    throw new Error(err.response?.data?.detail || 'Login failed');
  }
}
