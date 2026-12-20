import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { Form } from "./Forms";

jest.mock("react-datepicker", () => {
  const React = require("react");
  return function MockDatePicker({ id, placeholderText, onChange, selected }) {
    return React.createElement("input", {
      id,
      placeholder: placeholderText,
      value: selected ? selected.toISOString().slice(0, 10) : "",
      onChange: (event) => onChange(new Date(event.target.value)),
    });
  };
});

const fillForm = (container) => {
  fireEvent.change(screen.getByPlaceholderText("Enter your first name"), {
    target: { value: "Ada" },
  });
  fireEvent.change(screen.getByPlaceholderText("Enter a valid email address"), {
    target: { value: "ada@example.com" },
  });
  fireEvent.change(screen.getByPlaceholderText("Enter your phone number"), {
    target: { value: "0123456789" },
  });
  fireEvent.change(container.querySelector("#gender"), {
    target: { value: "female" },
  });
  fireEvent.change(screen.getByPlaceholderText("Select your date of Birth"), {
    target: { value: "1990-01-01" },
  });
  fireEvent.change(
    screen.getByPlaceholderText("Add additional comments or feedback"),
    { target: { value: "Hello there" } }
  );
};

beforeEach(() => {
  global.fetch = jest.fn();
});

afterEach(() => {
  delete global.fetch;
});

test("submits contact details to the Contact endpoint and resets on success", async () => {
  global.fetch.mockResolvedValue({
    ok: true,
    status: 201,
    json: async () => ({
      status: "Success",
      message: "Thanks! Your message has been sent.",
    }),
  });

  const { container } = render(<Form />);
  fillForm(container);
  fireEvent.submit(container.querySelector("form"));

  await waitFor(() => expect(global.fetch).toHaveBeenCalledTimes(1));
  expect(global.fetch).toHaveBeenCalledWith(
    "https://user-server-nzts.onrender.com/contact",
    expect.objectContaining({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
    })
  );

  const payload = JSON.parse(global.fetch.mock.calls[0][1].body);
  expect(payload).toMatchObject({
    firstname: "Ada",
    email: "ada@example.com",
    phone: "0123456789",
    gender: "female",
    comments: "Hello there",
  });
  expect(payload.dob).toMatch(/^1990-01-01/);

  await waitFor(() =>
    expect(screen.getByRole("status")).toHaveTextContent(
      "Thanks! Your message has been sent."
    )
  );
  await waitFor(() =>
    expect(screen.getByPlaceholderText("Enter your first name")).toHaveValue("")
  );
});

test("keeps the form values and shows the server error on failure", async () => {
  global.fetch.mockResolvedValue({
    ok: false,
    status: 503,
    json: async () => ({
      status: "Failed",
      message: "Contact service is temporarily unavailable.",
    }),
  });

  const { container } = render(<Form />);
  fillForm(container);
  fireEvent.submit(container.querySelector("form"));

  await waitFor(() =>
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Contact service is temporarily unavailable."
    )
  );
  await waitFor(() =>
    expect(screen.getByPlaceholderText("Enter your first name")).toHaveValue(
      "Ada"
    )
  );
});

test("shows an inline error when the network request fails", async () => {
  global.fetch.mockRejectedValue(new Error("offline"));

  const { container } = render(<Form />);
  fillForm(container);
  fireEvent.submit(container.querySelector("form"));

  expect(await screen.findByRole("alert")).toHaveTextContent(
    /failed to submit details/i
  );
  expect(screen.getByPlaceholderText("Enter your first name")).toHaveValue(
    "Ada"
  );
});
