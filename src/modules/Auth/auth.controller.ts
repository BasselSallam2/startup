import { authService } from "./auth.service";
import { SucessRes } from "@shared/responces/success.responces";
import type { Response, Request, NextFunction } from "express";
import asyncHandler from "express-async-handler";
import type { IAuth } from "./auth.interface";
import { ApiError } from "@utils/errorsHandlers/ApiError.handler";

class AuthController {
	private authService: typeof authService;
	constructor() {
		this.authService = authService;
	}

	login = asyncHandler(async (req: Request, res: Response) => {
		const { email, password } = req.body;
		const result = await this.authService.login(email, password);
		SucessRes.success(res, "Login successful", 200, result);
	});

	signup = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
		const data = req.body as IAuth & Record<string, string>;
		const { type } = req.params;
		if (!type || !["user", "employee"].includes(type)) next(new ApiError("Invalid user type", 400));
		data.type = type as "user" | "employee";
		const result = await this.authService.signup(data);
		SucessRes.success(res, "Signup successful", 201, result);
	});
}

export const authController = new AuthController();
