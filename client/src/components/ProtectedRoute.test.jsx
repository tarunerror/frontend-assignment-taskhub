import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";

const authValue = {
  isAuthenticated: false,
  logout: vi.fn(),
  token: null,
  user: null,
};

vi.mock("../context/AuthContext", () => ({
  useAuth: () => authValue,
}));

function renderWithRouter() {
  return render(
    <MemoryRouter initialEntries={["/dashboard"]}>
      <Routes>
        <Route path="/login" element={<h1>Login Page</h1>} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <h1>Dashboard Page</h1>
            </ProtectedRoute>
          }
        />
      </Routes>
    </MemoryRouter>
  );
}

describe("ProtectedRoute", () => {
  it("redirects unauthenticated users to login", () => {
    authValue.isAuthenticated = false;
    renderWithRouter();
    expect(screen.getByText("Login Page")).toBeInTheDocument();
  });
});
