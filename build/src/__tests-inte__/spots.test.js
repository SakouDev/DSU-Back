"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongodb_1 = require("mongodb");
const supertest_1 = __importDefault(require("supertest"));
const app_1 = __importDefault(require("../../app"));
const connect_1 = require("../database/connect");
let connection;
let clientMongo;
beforeAll(() => __awaiter(void 0, void 0, void 0, function* () {
    connection = yield (0, connect_1.databaseConnection)();
    const uri = `mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@${process.env.CLUSTER_ID}/${process.env.DB_NAME}?${process.env.DB_OPTIONS}`;
    clientMongo = yield mongodb_1.MongoClient.connect(uri);
}));
describe("POST / - set a spot", () => {
    it("set a spot", () => __awaiter(void 0, void 0, void 0, function* () {
        const result = yield (0, supertest_1.default)(app_1.default).post("/api/spots").send({ "address": "La cabane à bouc" }).set('Content-Type', 'application/json')
            .set('Accept', 'application/json');
        const collection = yield getCollection('spots', clientMongo);
        const resultToCheck = yield collection.findOne();
        expect(resultToCheck['address']).toEqual("La cabane à bouc");
        expect(result.body.address).toEqual("La cabane à bouc");
        expect(result.statusCode).toEqual(200);
    }));
    it("set an already existing spot", () => __awaiter(void 0, void 0, void 0, function* () {
        const result = yield (0, supertest_1.default)(app_1.default).post("/api/spots")
            .send({ "address": "La cabane à bouc" })
            .set('Content-Type', 'application/json')
            .set('Accept', 'application/json');
        expect(result.statusCode).toEqual(500);
    }));
});
describe("GET / - retrieve list of spots", () => {
    it("get list of spots", () => __awaiter(void 0, void 0, void 0, function* () {
        const result = yield (0, supertest_1.default)(app_1.default).get("/api/spots");
        const collection = yield getCollection('spots', clientMongo);
        const resultToCheck = yield collection.findOne();
        expect(resultToCheck['address']).toEqual("La cabane à bouc");
        expect(result.body[0].address).toEqual("La cabane à bouc");
        expect(result.statusCode).toEqual(200);
    }));
});
// afterAll(async () => {
//     await mongoose.connections[0].db.dropCollection('spots');
//     await mongoose.connections[0].db.dropCollection('books');
//     await mongoose.disconnect()
//     await clientMongo.close();
// })
/**
 *
 * @param coll
 * @param client
 * @returns
 */
function getCollection(coll, client) {
    return __awaiter(this, void 0, void 0, function* () {
        const db = client.db(process.env.DB_NAME);
        const collection = db.collection(coll);
        return collection;
    });
}
