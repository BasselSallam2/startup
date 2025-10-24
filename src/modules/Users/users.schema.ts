import type { Model } from "mongoose";
import { Schema, model, models } from "mongoose";
import type { IUser } from "./users.interface";


export const userSchema = new Schema<IUser>({
	name: { type: String, required: true },
	avatar: { type: String },
	phoneNumber: { type: String, required: true },
    active: { type: Boolean, default: true },
    deleted: { type: Boolean, default: false },
} ,
{
    timestamps: true,
    toJSON: {
        transform(doc,ret){
            delete ret.__v;
        }
    }
});



const userModel = (models.User || model<IUser>("user", userSchema)) as Model<IUser>;

export { userModel};
