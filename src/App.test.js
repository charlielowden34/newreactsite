import { render, screen } from "@testing-library/react";
import { HashRouter } from "react-router-dom";
import { CookiesProvider } from "react-cookie";
import App from "./App";

const renderApp = () =>
  render(
    <HashRouter>
      <CookiesProvider>
        <App />
      </CookiesProvider>
    </HashRouter>,
  );

beforeEach(() => {
  sessionStorage.clear();
  window.location.hash = "";
  global.fetch = jest.fn(() => Promise.reject(new Error("API unavailable")));
});

afterEach(() => {
  delete global.fetch;
  jest.restoreAllMocks();
});

test("redirects unauthenticated visitors to the login page", async () => {
  renderApp();

  const heading = await screen.findByRole("heading", { level: 1 });
  expect(heading).toHaveTextContent(/log in/i);
  expect(
    screen.getByPlaceholderText("Enter a valid email address"),
  ).toBeInTheDocument();
});

test("404 page links Sign up to the real signup route", async () => {
  window.location.hash = "#/nope";
  renderApp();

  expect(
    await screen.findByRole("heading", { name: /404 page not found/i }),
  ).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /sign up/i })).toHaveAttribute(
    "href",
    "#/user/signup",
  );
});
