import GenericService from "@shared/generic.service"
import type { IUser } from "./users.interface"
import { userModel } from "./users.schema"

export class UsersService extends GenericService<IUser>{
 constructor(){
    super(userModel);
 }

}

export default new UsersService();