// src/services/api/AuthService.ts
import axios from 'axios';

export class AuthService {
  static async login(username: string, password: string) {
    return axios.post(`${process.env.BASE_URL}/api/login`, { username, password });
  }
}
