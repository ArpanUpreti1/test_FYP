export enum UserRole {
  USER = 'user',
  FARMER = 'farmer'
}

export interface User {
  id: string;
  email: string;
  role: UserRole;
  username?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export enum ViewState {
  ONBOARDING = 'ONBOARDING',
  LOGIN = 'LOGIN',
  REGISTER = 'REGISTER'
}
