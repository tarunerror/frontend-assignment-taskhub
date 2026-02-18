const request = require("supertest");
const app = require("../src/app");
const { clearTestDb, connectTestDb, disconnectTestDb } = require("./helpers/testDb");

async function registerAndGetToken() {
  const payload = {
    name: "Profile User",
    email: "profile@example.com",
    password: "Password123!",
  };

  const response = await request(app).post("/api/auth/register").send(payload);
  return response.body.token;
}

describe("Profile API", () => {
  beforeAll(async () => {
    await connectTestDb();
  });

  afterAll(async () => {
    await disconnectTestDb();
  });

  beforeEach(async () => {
    await clearTestDb();
  });

  it("rejects profile requests without token", async () => {
    const response = await request(app).get("/api/profile");
    expect(response.statusCode).toBe(401);
  });

  it("returns current profile with valid token", async () => {
    const token = await registerAndGetToken();
    const response = await request(app).get("/api/profile").set("Authorization", `Bearer ${token}`);

    expect(response.statusCode).toBe(200);
    expect(response.body.email).toBe("profile@example.com");
  });

  it("updates current profile data", async () => {
    const token = await registerAndGetToken();
    const response = await request(app)
      .patch("/api/profile")
      .set("Authorization", `Bearer ${token}`)
      .send({ name: "Updated User" });

    expect(response.statusCode).toBe(200);
    expect(response.body.name).toBe("Updated User");
  });

  it("rejects invalid profile updates", async () => {
    const token = await registerAndGetToken();
    const response = await request(app)
      .patch("/api/profile")
      .set("Authorization", `Bearer ${token}`)
      .send({ name: "" });

    expect(response.statusCode).toBe(400);
    expect(response.body.message).toMatch(/validation/i);
  });
});
