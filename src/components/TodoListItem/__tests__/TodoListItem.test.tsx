import { render, screen, fireEvent } from "@testing-library/react";
import TodoListItem from "../TodoListItem";
import { TodoItem } from "../../../store/todoStore";
import "@testing-library/jest-dom";
import { useTodoStore } from "../../../store/todoStore";

jest.mock("../../../store/todoStore", () => ({
  useTodoStore: jest.fn(),
}));

describe("TodoListItem Component", () => {
  const mockSetOpenUpdateModal = jest.fn();
  const mockSetUpdateTaskInfo = jest.fn();
  const mockToggleTodo = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  const sampleTodoData: TodoItem[] = [
    {
      id: "1",
      text: "Complete quantum computing project",
      createdBy: "Alice",
      createdAt: "11:25 pm",
      completed: false,
    },
    {
      id: "2",
      text: "Prepare for Toastmasters speech",
      createdBy: "Bob",
      createdAt: "11:26 pm",
      completed: true,
    },
  ];

  test("renders todo items correctly", () => {
    render(
      <TodoListItem
        todoData={sampleTodoData}
        setOpenUpdateModal={mockSetOpenUpdateModal}
        setUpdateTaskInfo={mockSetUpdateTaskInfo}
      />
    );

    expect(
      screen.getByText("Complete quantum computing project")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Prepare for Toastmasters speech")
    ).toBeInTheDocument();
    expect(screen.getByText("Alice")).toBeInTheDocument();
    expect(screen.getByText("Bob")).toBeInTheDocument();
    expect(screen.getByText("11:25 pm")).toBeInTheDocument();
    expect(screen.getByText("11:26 pm")).toBeInTheDocument();
  });

  test("should toggle the checkbox when the input is checked and trigger toggleTodo", () => {
    const mockTodos = [{ id: "1", text: "Test Task 1", completed: false }];
    (useTodoStore as unknown as jest.Mock).mockImplementation((selector) =>
      selector({
        todos: mockTodos,
        toggleTodo: mockToggleTodo,
      })
    );

    render(
      <TodoListItem
        todoData={sampleTodoData}
        setOpenUpdateModal={mockSetOpenUpdateModal}
        setUpdateTaskInfo={mockSetUpdateTaskInfo}
      />
    );

    const firstCheckbox = screen.getAllByRole("checkbox")[0];
    fireEvent.click(firstCheckbox);

    expect(mockToggleTodo).toHaveBeenCalledWith("1");
  });

  test("clicking on task name opens update modal", () => {
    render(
      <TodoListItem
        todoData={sampleTodoData}
        setOpenUpdateModal={mockSetOpenUpdateModal}
        setUpdateTaskInfo={mockSetUpdateTaskInfo}
      />
    );

    const firstTask = screen.getByText("Complete quantum computing project");
    fireEvent.click(firstTask);
    expect(mockSetOpenUpdateModal).toHaveBeenCalledWith(true);
    expect(mockSetUpdateTaskInfo).toHaveBeenCalledWith({
      id: "1",
      text: "Complete quantum computing project",
    });
  });
});
