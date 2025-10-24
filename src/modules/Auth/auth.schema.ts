import { hashPasswordPlugin } from "mongoosePlugins/auth.plugin";
import type { IAuth } from "./auth.interface";
import { type Model, Schema, model, models } from "mongoose";

const authSchema = new Schema<IAuth>(
	{
		email: { type: String, required: true },
		password: { type: String, required: true },
		type: { type: String, required: true, enum: ["user", "employee"] },
		authId: { type: Schema.Types.ObjectId, required: true, refPath: "type" },
	},
	{
		timestamps: true,
		toJSON: {
			transform(doc, ret) {
				delete ret.__v;
				delete ret.password;
			},
		},
	}
);


authSchema.plugin(hashPasswordPlugin);

export const authModel = (models.Auth || model<IAuth>("Auth", authSchema)) as Model<IAuth>;