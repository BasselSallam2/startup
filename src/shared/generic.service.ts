import type { Model } from "mongoose";
import { ErrorRes } from "./responces/errors.responces";
import { apiFeature } from "@utils/apiFeature";
import { clearByPattern, clearPattern, getPattern } from "@config/redis/cacheHelper";
import CryptoJS from 'crypto-js';

type getOneOptions = {
	fields?: string;
	populate?: string;
};

class GenericService<T> {
	private mongooseModel: Model<T>;
	constructor(mongooseModel: Model<T>) {
		this.mongooseModel = mongooseModel;
	}

	createOne(data: Partial<T>): Promise<T> {
		clearPattern(this.mongooseModel);
		return this.mongooseModel.create(data);
	}

	async deleteOne(id: string): Promise<T> {
		const document = await this.mongooseModel.findById(id);
		if (!document) ErrorRes.documentNotFound();
		clearPattern(this.mongooseModel);
		return this.mongooseModel.findByIdAndDelete(id);
	}

	async softDeleteOne(id: string): Promise<T> {
		const document = await this.mongooseModel.findById(id);
		if (!document) ErrorRes.documentNotFound();
		clearPattern(this.mongooseModel);
		return this.mongooseModel.findByIdAndUpdate(id, { isDeleted: true });
	}

	async updateOne(id: string, data: Partial<T>): Promise<T> {
		 const cachePattern = `*${this.mongooseModel.modelName}:*:*`;
        await clearByPattern(cachePattern);
		const document = await this.mongooseModel.findById(id).exec();
		if (!document) ErrorRes.documentNotFound();
		clearPattern(this.mongooseModel);
		return await this.mongooseModel.findByIdAndUpdate(id, data, { new: true }).exec();
	}

	async getOne(id: string, getOneOptions?: getOneOptions): Promise<T> {
		const document = await this.mongooseModel.findById(id);
		if (!document) ErrorRes.documentNotFound();
		let query = this.mongooseModel.findById(id);

		if (getOneOptions?.fields) {
			query = query.select(getOneOptions.fields);
		}

		if (getOneOptions?.populate) {
			query = query.populate(getOneOptions.populate);
		}

		return query.cache(600000 , getPattern(this.mongooseModel , JSON.stringify(query))).exec();
	}
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	async getAll(querystring?: Record<string, any>) {
		const mongoQuery = this.mongooseModel.find();

		const { paginationResult, MongooseQuery } = await new apiFeature(mongoQuery, querystring)
			.sort()
			.search(["email", "name"])
			.filter()
			.select()
			.paginate();
		const data = await MongooseQuery.cache(600000 , getPattern(this.mongooseModel , JSON.stringify(querystring))).exec();
		return { paginationResult, data };
	}
}

export default GenericService;
