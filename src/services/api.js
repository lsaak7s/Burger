import axios from 'axios';

export const api = axios.create({ baseURL: 'http://localhost:3000' });

api.interceptors.request.use((config) => {
  const userDataRaw = localStorage.getItem('burger:userData');
  const userData = userDataRaw && JSON.parse(userDataRaw);

  const token = userData && userData.token;

  config.headers.authorization = `Bearer ${token}`;

  return config;
});
