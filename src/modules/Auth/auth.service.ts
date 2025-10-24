import type { Model } from "mongoose";
import { authModel } from "./auth.schema";
import type { IAuth } from "./auth.interface";
import { ErrorRes } from "@shared/responces/errors.responces";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { getEnv } from "@utils/envHelper";
import { userModel } from "@modules/Users/users.schema";

class AuthService {
	private authModel: Model<IAuth>;
	constructor() {
		this.authModel = authModel;
	}

	public selectModel(type: string) {
		switch (type) {
			case "user":
				return userModel;
		}
	}

	async login(email: string, password: string) {
		const user = await this.authModel.findOne({ email });
		if (!user) {
			return ErrorRes.userNotFound();
		}
		const isPasswordValid = await bcrypt.compare(password, user.password);
		if (!isPasswordValid) {
			return ErrorRes.invalidPassword();
		}
		const payload = { id: user.authId, type: user.type };
		const token = jwt.sign(payload, getEnv("JWT_SECRET_KEY"));
		return { token };
	}
	//
	async signup(data: IAuth & Record<string, string>) {
		const { email, password, type } = data;
		const anotherData = delete data.email && delete data.password && delete data.type && data;
		const isRegistred = await this.authModel.findOne({ email });
		if (isRegistred) ErrorRes.userAlreadyExists();
		const model = this.selectModel(type);
		const newUser = await model.create(anotherData);
		const newCredentials = await authModel.create({ email, password, type, authId: newUser._id });
		const payload = { id: newCredentials._id, type: newCredentials.type };
		const token = jwt.sign(payload, getEnv("JWT_SECRET_KEY"));
		return {token};
	}
}

export const authService = new AuthService();
