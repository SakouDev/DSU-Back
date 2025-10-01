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
const mongoose_1 = __importDefault(require("mongoose"));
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
        const result = yield (0, supertest_1.default)(app_1.default).post("/api/spots").send({ address: "La cabane à bouc" }).set('Content-Type', 'application/json')
            .set('Accept', 'application/json');
        const collection = yield getCollection('spots', clientMongo);
        const resultToCheck = yield collection.findOne();
        expect(resultToCheck['address']).toEqual("La cabane à bouc");
        expect(result.body.address).toEqual("La cabane à bouc");
        expect(result.statusCode).toEqual(200);
    }));
    it("check spot & set a book", () => __awaiter(void 0, void 0, void 0, function* () {
        const spotResult = yield (0, supertest_1.default)(app_1.default).get("/api/spots");
        const collection = yield getCollection('spots', clientMongo);
        const resultToCheck = yield collection.findOne();
        expect(resultToCheck['address']).toEqual("La cabane à bouc");
        expect(spotResult.body[0].address).toEqual("La cabane à bouc");
        const result = yield (0, supertest_1.default)(app_1.default).post("/api/books")
            .send({
            "name": "Test Book Create",
            "author": "test Test",
            "spot_id": spotResult.body[0]._id
        })
            .set('Content-Type', 'application/json')
            .set('Accept', 'application/json');
        const bookCollection = yield getCollection('books', clientMongo);
        const bookResultToCheck = yield bookCollection.findOne();
        expect(result.statusCode).toEqual(200);
        expect(bookResultToCheck['name']).toEqual("Test Book Create");
        expect(result.body.name).toEqual("Test Book Create");
    }));
    it("borrow book", () => __awaiter(void 0, void 0, void 0, function* () {
        const borrowingUsers = yield (0, supertest_1.default)(app_1.default).get("/api/list");
        const bookCollection = yield (0, supertest_1.default)(app_1.default).get("/api/books");
        const borrowResult = yield (0, supertest_1.default)(app_1.default).put(`/api/books/${bookCollection.body[0]._id}`).send({
            user_id: borrowingUsers.body[0].code
        }).set('Content-Type', 'application/json').set('Accept', 'application/json');
        const bookCollection2 = yield getCollection('books', clientMongo);
        const bookResultToCheck = yield bookCollection2.findOne();
        expect(borrowResult.statusCode).toEqual(200);
        expect(bookResultToCheck['user_id']).toEqual(borrowingUsers.body[0].code);
        expect(borrowResult.body.message).toEqual("Book successfully updated.");
    }));
    it("return book", () => __awaiter(void 0, void 0, void 0, function* () {
        const bookCollection = yield (0, supertest_1.default)(app_1.default).get("/api/books");
        const borrowResult = yield (0, supertest_1.default)(app_1.default).put(`/api/books/${bookCollection.body[0]._id}`).send({
            user_id: null,
            date: null
        }).set('Content-Type', 'application/json').set('Accept', 'application/json');
        const bookCollection2 = yield getCollection('books', clientMongo);
        const bookResultToCheck = yield bookCollection2.findOne();
        expect(borrowResult.statusCode).toEqual(200);
        expect(bookResultToCheck['user_id']).toEqual(null);
        expect(bookResultToCheck['date']).toEqual(null);
        expect(borrowResult.body.message).toEqual("Book successfully updated.");
    }));
    it("borrow book fake cardmember id", () => __awaiter(void 0, void 0, void 0, function* () {
        const borrowingUsers = yield (0, supertest_1.default)(app_1.default).get("/api/list");
        const bookCollection = yield (0, supertest_1.default)(app_1.default).get("/api/books");
        const borrowResult = yield (0, supertest_1.default)(app_1.default).put(`/api/books/${bookCollection.body[0]._id}`).send({
            user_id: "gaytan"
        }).set('Content-Type', 'application/json').set('Accept', 'application/json');
        const bookCollection2 = yield getCollection('books', clientMongo);
        const bookResultToCheck = yield bookCollection2.findOne();
        expect(borrowResult.statusCode).toEqual(400);
        expect(bookResultToCheck['user_id']).toEqual(null);
        expect(borrowResult.body.message).toEqual("Invalid member card");
    }));
    it("borrow fake book", () => __awaiter(void 0, void 0, void 0, function* () {
        const borrowingUsers = yield (0, supertest_1.default)(app_1.default).get("/api/list");
        const bookCollection = yield (0, supertest_1.default)(app_1.default).get("/api/books");
        const borrowResult = yield (0, supertest_1.default)(app_1.default).put(`/api/books/63e4f22ac5c550de4aac8f59`).send({
            user_id: borrowingUsers.body[0].code
        }).set('Content-Type', 'application/json').set('Accept', 'application/json');
        expect(borrowResult.statusCode).toEqual(500);
        expect(borrowResult.body.message).toEqual("Could not update");
    }));
});
afterAll(() => __awaiter(void 0, void 0, void 0, function* () {
    yield mongoose_1.default.connections[0].db.dropCollection('spots');
    yield mongoose_1.default.connections[0].db.dropCollection('books');
    yield mongoose_1.default.disconnect();
    yield clientMongo.close();
}));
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
