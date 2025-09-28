import { render, screen, fireEvent } from "@testing-library/react";
import App from "../App";

test("renders Weather App title", () => {
  render(<App />);
  const title = screen.getByText(/Weather App/i);
  expect(title).toBeInTheDocument();
});

test("search input works", () => {
  render(<App />);
  const input = screen.getByPlaceholderText(/Enter city name/i);
  fireEvent.change(input, { target: { value: "London" } });
  expect(input.value).toBe("London");
});
