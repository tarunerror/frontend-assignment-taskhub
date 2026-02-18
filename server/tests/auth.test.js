const request = require("supertest");
const app = require("../src/app");
const { clearTestDb, connectTestDb, disconnectTestDb } = require("./helpers/testDb");

describe("Auth API", () => {
  beforeAll(async () => {
    await connectTestDb();
  });

  afterAll(async () => {
    await disconnectTestDb();
  });

  beforeEach(async () => {
    await clearTestDb();
  });

  it("registers a new user and returns a token", async () => {
    const payload = {
      name: "Alice Doe",
      email: "alice@example.com",
      password: "Password123!",
    };

    const response = await request(app).post("/api/auth/register").send(payload);

    expect(response.statusCode).toBe(201);
    expect(response.body).toHaveProperty("token");
    expect(response.body.user.email).toBe(payload.email);
    expect(response.body.user).not.toHaveProperty("passwordHash");
  });

  it("rejects duplicate registration", async () => {
    const payload = {
      name: "Alice Doe",
      email: "alice@example.com",
      password: "Password123!",
    };

    await request(app).post("/api/auth/register").send(payload);
    const duplicateResponse = await request(app).post("/api/auth/register").send(payload);

    expect(duplicateResponse.statusCode).toBe(409);
    expect(duplicateResponse.body.message).toMatch(/already exists/i);
  });

  it("logs in with valid credentials", async () => {
    const payload = {
      name: "Bob Doe",
      email: "bob@example.com",
      password: "Password123!",
    };

    await request(app).post("/api/auth/register").send(payload);
    const loginResponse = await request(app)
      .post("/api/auth/login")
      .send({ email: payload.email, password: payload.password });

    expect(loginResponse.statusCode).toBe(200);
    expect(loginResponse.body).toHaveProperty("token");
    expect(loginResponse.body.user.email).toBe(payload.email);
  });

  it("rejects login with invalid password", async () => {
    const payload = {
      name: "Bob Doe",
      email: "bob@example.com",
      password: "Password123!",
    };

    await request(app).post("/api/auth/register").send(payload);
    const loginResponse = await request(app)
      .post("/api/auth/login")
      .send({ email: payload.email, password: "WrongPass!123" });

    expect(loginResponse.statusCode).toBe(401);
    expect(loginResponse.body.message).toMatch(/invalid credentials/i);
  });

  it("invalidates active token on logout", async () => {
    const payload = {
      name: "Carol Doe",
      email: "carol@example.com",
      password: "Password123!",
    };

    const registerResponse = await request(app).post("/api/auth/register").send(payload);
    const token = registerResponse.body.token;

    const logoutResponse = await request(app)
      .post("/api/auth/logout")
      .set("Authorization", `Bearer ${token}`);

    expect(logoutResponse.statusCode).toBe(200);

    const profileWithRevokedToken = await request(app)
      .get("/api/profile")
      .set("Authorization", `Bearer ${token}`);

    expect(profileWithRevokedToken.statusCode).toBe(401);
  });
});
