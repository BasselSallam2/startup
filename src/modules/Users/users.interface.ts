import type { Document } from "mongoose";

export interface IUser extends Document {
	name: string;
	avatar?: string;
	phoneNumber: string;
	active: boolean;
	deleted: boolean;
}
