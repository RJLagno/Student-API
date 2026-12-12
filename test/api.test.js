const test = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");
const app = require("../app");

test("GET / should show that the API is running", async () => {
  const response = await request(app).get("/");
  assert.equal(response.status, 200);
  assert.match(response.text, /API is running/);
});

test("GET /api/students should return the student list", async () => {
  const response = await request(app).get("/api/students");
  assert.equal(response.status, 200);
  assert.equal(response.body.length, 2);
  assert.equal(response.body[0].name, "Ana");
});

test("GET /api/students/1 should return one student", async () => {
  const response = await request(app).get("/api/students/1");
  assert.equal(response.status, 200);
  assert.equal(response.body.name, "Ana");
});

test("GET /api/students/99 should return not found", async () => {
  const response = await request(app).get("/api/students/99");
  assert.equal(response.status, 404);
  assert.equal(response.body.message, "Student not found");
});
