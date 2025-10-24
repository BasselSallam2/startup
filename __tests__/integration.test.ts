

// import { mock, describe, it, expect } from "bun:test";

// mock.module("../src/config/db.config.ts", () => ({
//   connectDB: () => Promise.resolve(),
// }));

// mock.module("../src/config/redis/init.ts", () => ({
//   Cache: {
//     clear: () => {},
//   },
// }));

// import app from "../src/app";
// import request from "supertest";

// describe("App Health Check", () => {
// 	it("GET /api/health - should return status 200 and OK message", async () => {
// 		const response = await request(app).get("/api/health");
// 		expect(response.statusCode).toBe(200);
// 		expect(response.body).toEqual({ status: "OK" });
// 	});
// });
