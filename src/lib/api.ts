import axios from 'axios'

export const api = axios.create({
  baseURL: '/api',
  timeout: 10_000,
  paramsSerializer: { indexes: null },
})
