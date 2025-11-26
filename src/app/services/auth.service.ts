import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly VALID_EMAIL = "dayse@designer.com";
  private readonly VALID_PASSWORD = "123456";

  constructor() {}

  login(email: string, password: string): boolean {
    if (email === this.VALID_EMAIL && password === this.VALID_PASSWORD) {
      localStorage.setItem("isLoggedIn", "true");
      return true;
    }
    return false;
  }

  logout() {
    localStorage.removeItem("isLoggedIn");
  }

  isAuthenticated(): boolean {
    return localStorage.getItem("isLoggedIn") === "true";
  }
}
