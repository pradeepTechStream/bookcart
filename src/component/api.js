
import axiosClient from "./axiosClient";


const API_URL = "books";

const AUTH_API_URL = "auth/login";


export const addBook = (book) => axiosClient.post(API_URL, book);

export const getBooks = (page = 0, size = 5) =>axiosClient.get(`${API_URL}?page=${page}&size=${size}`);

export const deleteBook = (id) =>axiosClient.delete(`${API_URL}/${id}`);

export const login = (username, password) =>axiosClient.post(AUTH_API_URL,{username,password});

//export const getBooks = () =>axios.get(API_URL);
