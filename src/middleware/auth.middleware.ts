import type { tokenDecode } from "@modules/Auth/auth.interface";
import { ErrorRes } from "@shared/responces/errors.responces";
import { getEnv } from "@utils/envHelper";
import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { authService } from "@modules/Auth/auth.service";
import type { IUser } from "@modules/Users/users.interface";
import type { Types } from "mongoose";
import { devLogger } from "@utils/devLogger";
import asyncHandler from "express-async-handler";

const getToken = (req: Request) => {
	if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
		return req.headers.authorization.split(" ")[1];
	} else {
		ErrorRes.tokenNotFound();
	}
};

const verifyToken = (token: string) => {
	try {
		return jwt.verify(token, getEnv("JWT_SECRET_KEY"));
	} catch (error) {
		devLogger(error);
		ErrorRes.invalidToken();
	}
};

export const protect = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
	const token = getToken(req);
	const decoded = verifyToken(token) as tokenDecode;
	req.user = decoded;
	next();
});

export const sensitiveProtect = asyncHandler(
	async (req: Request, res: Response, next: NextFunction) => {
		const token = getToken(req);
		const decoded = verifyToken(token) as tokenDecode;
		const model = authService.selectModel(decoded.type);
		const user = (await model.findById(decoded.id)) as IUser;
		if(!user) next(ErrorRes.userNotFound());
		if (!user.active) next(ErrorRes.userNotActive());
		if (user.deleted) next(ErrorRes.userDeleted());
		req.user = { id: user._id as Types.ObjectId, type: decoded.type };
		next();
	}
);
