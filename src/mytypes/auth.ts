export interface User {
  first_name: string;
  last_name: string;
  user_name: string;
  email: string;
  profile_image: string;
}
export interface LoginResponse {
  user: User;
  token: string;
}