import "@config/redis/init";
import { connectDB } from "@config/db.config";
import { devLogger } from "@utils/devLogger";
import { getEnv } from "@utils/envHelper";
import app from "app";


const startServer = async () => {
	await connectDB();
	devLogger("Server Connected With DB Successfully");
	app.listen(getEnv("PORT"), () => {
		devLogger("Server started at port 3000");
	});
};

startServer();
