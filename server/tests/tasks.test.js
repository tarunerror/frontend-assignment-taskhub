const request = require("supertest");
const app = require("../src/app");
const { clearTestDb, connectTestDb, disconnectTestDb } = require("./helpers/testDb");

async function registerUserAndGetToken(userSeed) {
  const payload = {
    name: `${userSeed} User`,
    email: `${userSeed}@example.com`,
    password: "Password123!",
  };
  const response = await request(app).post("/api/auth/register").send(payload);
  return response.body.token;
}

async function createTask(token, overrides = {}) {
  return request(app)
    .post("/api/tasks")
    .set("Authorization", `Bearer ${token}`)
    .send({
      title: "Default Task",
      description: "Default description",
      priority: "medium",
      status: "todo",
      ...overrides,
    });
}

describe("Tasks API", () => {
  beforeAll(async () => {
    await connectTestDb();
  });

  afterAll(async () => {
    await disconnectTestDb();
  });

  beforeEach(async () => {
    await clearTestDb();
  });

  it("rejects unauthenticated access", async () => {
    const response = await request(app).get("/api/tasks");
    expect(response.statusCode).toBe(401);
  });

  it("creates and lists tasks for the current user", async () => {
    const token = await registerUserAndGetToken("owner");
    const createResponse = await createTask(token, { title: "Finish assignment" });
    expect(createResponse.statusCode).toBe(201);

    const listResponse = await request(app).get("/api/tasks").set("Authorization", `Bearer ${token}`);
    expect(listResponse.statusCode).toBe(200);
    expect(listResponse.body.items).toHaveLength(1);
    expect(listResponse.body.items[0].title).toBe("Finish assignment");
  });

  it("updates and deletes a task", async () => {
    const token = await registerUserAndGetToken("editor");
    const createResponse = await createTask(token, { title: "Update me" });
    const taskId = createResponse.body.id;

    const updateResponse = await request(app)
      .patch(`/api/tasks/${taskId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ status: "done", priority: "high" });

    expect(updateResponse.statusCode).toBe(200);
    expect(updateResponse.body.status).toBe("done");
    expect(updateResponse.body.priority).toBe("high");

    const deleteResponse = await request(app)
      .delete(`/api/tasks/${taskId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(deleteResponse.statusCode).toBe(200);
  });

  it("does not allow cross-user access", async () => {
    const tokenA = await registerUserAndGetToken("ownera");
    const tokenB = await registerUserAndGetToken("ownerb");
    const createResponse = await createTask(tokenA, { title: "Private task" });
    const taskId = createResponse.body.id;

    const response = await request(app).get(`/api/tasks/${taskId}`).set("Authorization", `Bearer ${tokenB}`);
    expect(response.statusCode).toBe(404);
  });

  it("supports searching and filtering", async () => {
    const token = await registerUserAndGetToken("filter");

    await createTask(token, { title: "Write report", status: "todo", priority: "high" });
    await createTask(token, { title: "Review PR", status: "in_progress", priority: "medium" });
    await createTask(token, { title: "Ship release", status: "done", priority: "high" });

    const response = await request(app)
      .get("/api/tasks?search=report&status=todo&priority=high")
      .set("Authorization", `Bearer ${token}`);

    expect(response.statusCode).toBe(200);
    expect(response.body.items).toHaveLength(1);
    expect(response.body.items[0].title).toBe("Write report");
  });
});
