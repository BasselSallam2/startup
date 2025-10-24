import type { Document, Types } from "mongoose";
export interface IAuth extends Document  {
    email: string;
    password: string;
    type: "user" | "employee";
    authId: Types.ObjectId;
}

export interface tokenDecode{
    id: Types.ObjectId;
    type: string;
}