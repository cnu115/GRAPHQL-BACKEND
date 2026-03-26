import { JwtPayload } from "jsonwebtoken";

export interface UserType {
  _id?: string;
  name?: string;
  email?: string;
  age?: number;
  password?: string;
  token?: string;
  message?: string
}

export interface UserPagination{
  data: UserType[];
  total: number;
  limit: number;
  page: number;
}

export interface Context {
  user?: {
    name?: string;
    email?: string;
    age?: number;
  };    // populated after auth check
}

export type MyJwtPayload = JwtPayload & {
  name?: string
  email?: string
  age?: number
}