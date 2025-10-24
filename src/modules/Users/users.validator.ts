import { UserValidationRules } from "./users.validation.rules";
import {validateResult} from "@middleware/validationRequest"
import { body } from "express-validator";

export const updateUserValidation = [
    UserValidationRules.text(body("name"), 3, 50).optional(),
    UserValidationRules.text(body("phoneNumber"), 10, 10).optional(),
    validateResult
]