import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Login from "./Login";
import { useAuth } from "./auth/auth";

jest.mock("./auth/auth", () => ({
  useAuth: jest.fn(),
}));

const login = jest.fn();

const submitCredentials = (password) => {
  fireEvent.change(screen.getByPlaceholderText("Enter a valid email address"), {
    target: { value: "ada@example.com" },
  });
  fireEvent.change(screen.getByPlaceholderText("Enter your password"), {
    target: { value: password },
  });
  fireEvent.submit(
    screen.getByRole("button", { name: /^log in$/i }).closest("form")
  );
};

beforeEach(() => {
  login.mockReset();
  useAuth.mockReturnValue({ login });
  global.fetch = jest.fn();
});

afterEach(() => {
  delete global.fetch;
});

test("allows a second login attempt after a failed one", async () => {
  global.fetch
    .mockResolvedValueOnce({
      json: async () => ({
        status: "Failed",
        message: "Invalid email or password",
      }),
    })
    .mockResolvedValueOnce({
      json: async () => ({
        status: "Success",
        data: { _id: "user-1" },
      }),
    });

  render(
    <MemoryRouter>
      <Login />
    </MemoryRouter>
  );

  submitCredentials("wrongpass");

  expect(await screen.findByRole("alert")).toHaveTextContent(
    /invalid email or password/i
  );

  submitCredentials("correctpass");

  await waitFor(() => expect(global.fetch).toHaveBeenCalledTimes(2));
  await waitFor(() =>
    expect(login).toHaveBeenCalledWith({ _id: "user-1" })
  );
});
