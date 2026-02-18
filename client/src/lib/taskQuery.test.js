import { buildTaskQuery } from "./taskQuery";

describe("buildTaskQuery", () => {
  it("builds query params from search and filters", () => {
    const result = buildTaskQuery({
      priority: "high",
      search: "report",
      status: "todo",
    });

    expect(result).toBe("search=report&status=todo&priority=high");
  });

  it("returns empty string for empty filters", () => {
    const result = buildTaskQuery({
      priority: "all",
      search: "",
      status: "all",
    });

    expect(result).toBe("");
  });
});
