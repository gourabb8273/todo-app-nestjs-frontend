import { render, screen, fireEvent } from "@testing-library/react";
import { act } from "react";
import App from "./App";
import "@testing-library/jest-dom";
import { useTodoStore } from "./store/todoStore";

jest.mock("./store/todoStore", () => ({
  useTodoStore: jest.fn(),
}));

describe("App Component", () => {
  beforeEach(() => {
    (useTodoStore as unknown as jest.Mock).mockImplementation((selector) =>
      selector({
        todos: [],
        addTodo: jest.fn(),
      editTodo: jest.fn(),
      })
    );

  });

  test("renders the app with necessary elements", () => {
    render(<App />);
    expect(screen.getByText("To-Do")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Create New/i })).toBeInTheDocument();
  });

  test("opens create modal if create new is clicked", () => {
    render(<App />);
    const createButton = screen.getByRole("button", { name: /Create New/i });

    act(() => {
      fireEvent.click(createButton);
    });
    expect(screen.getByText("Create New To-Do")).toBeInTheDocument();
  });
});
