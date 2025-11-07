import { render, screen } from "@testing-library/react";
import TodoList from "../TodoList";
import { useTodoStore } from "../../../store/todoStore";
import { FILTER_OPTIONS } from "../../../constants/FilterConstant";
import { SORT_OPTIONS } from "../../../constants/SortConstant";
import "@testing-library/jest-dom";

jest.mock("../../../store/todoStore", () => ({
  useTodoStore: jest.fn(),
}));

describe("TodoList Component", () => {
  const mockSetOpenUpdateModal = jest.fn();
  const mockSetUpdateTaskInfo = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders empty state when no todos are available", () => {
    (useTodoStore as unknown as jest.Mock).mockImplementation((selector) =>
        selector({
          todos: [],  
        })
      );

    render(
      <TodoList
        searchText=""
        filterText={FILTER_OPTIONS.CLEAR}
        sortText={SORT_OPTIONS.CLEAR}
        setOpenUpdateModal={mockSetOpenUpdateModal}
        setUpdateTaskInfo={mockSetUpdateTaskInfo}
      />
    );

    expect(
      screen.getByText("Input your first shared to-do")
    ).toBeInTheDocument();
  });

  test("renders todos when available", () => {
    const mockTodos = [{ id: "1", text: "Test Task 1", completed: false }];
    (useTodoStore as unknown as jest.Mock).mockImplementation((selector) =>
        selector({
          todos: mockTodos,  
        })
      );

    render(
      <TodoList
        searchText=""
        filterText={FILTER_OPTIONS.CLEAR}
        sortText={SORT_OPTIONS.NEWEST}
        setOpenUpdateModal={mockSetOpenUpdateModal}
        setUpdateTaskInfo={mockSetUpdateTaskInfo}
      />
    );

    expect(screen.getByText("Test Task 1")).toBeInTheDocument();
  });

  test("filters completed todos", () => {
    const mockTodos = [
      { id: "1", text: "Completed Task", completed: true },
      { id: "2", text: "Incomplete Task", completed: false },
    ];

    (useTodoStore as unknown as jest.Mock).mockImplementation((selector) =>
        selector({
          todos: mockTodos,  
        })
      );

    render(
      <TodoList
        searchText=""
        filterText={FILTER_OPTIONS.COMPLETED}
        sortText={SORT_OPTIONS.NEWEST}
        setOpenUpdateModal={mockSetOpenUpdateModal}
        setUpdateTaskInfo={mockSetUpdateTaskInfo}
      />
    );

    expect(screen.getByText("Completed Task")).toBeInTheDocument();
    expect(screen.queryByText("Incomplete Task")).not.toBeInTheDocument();
  });

  test("filters incomplete todos", () => {
    const mockTodos = [
      { id: "1", text: "Completed Task", completed: true },
      { id: "2", text: "Incomplete Task", completed: false },
    ];

    (useTodoStore as unknown as jest.Mock).mockImplementation((selector) =>
        selector({
          todos: mockTodos,  
        })
      );

    render(
      <TodoList
        searchText=""
        filterText={FILTER_OPTIONS.INCOMPLETE}
        sortText={SORT_OPTIONS.NEWEST}
        setOpenUpdateModal={mockSetOpenUpdateModal}
        setUpdateTaskInfo={mockSetUpdateTaskInfo}
      />
    );

    expect(screen.getByText("Incomplete Task")).toBeInTheDocument();
    expect(screen.queryByText("Completed Task")).not.toBeInTheDocument();
  });

  test("sorts todos by newest first", () => {
    const mockTodos = [
      { id: "1", text: "Old Task", createdAt: "10:00 am" },
      { id: "2", text: "New Task", createdAt: "12:00 pm" },
    ];

    (useTodoStore as unknown as jest.Mock).mockImplementation((selector) =>
        selector({
          todos: mockTodos,  
        })
      );

    render(
      <TodoList
        searchText=""
        filterText={FILTER_OPTIONS.CLEAR}
        sortText={SORT_OPTIONS.NEWEST}
        setOpenUpdateModal={mockSetOpenUpdateModal}
        setUpdateTaskInfo={mockSetUpdateTaskInfo}
      />
    );

    const renderedTasks = screen.getAllByText(/Task/);
    expect(renderedTasks[0]).toHaveTextContent("New Task");
    expect(renderedTasks[1]).toHaveTextContent("Old Task");
  });

  test("filters todos based on search text", () => {
    const mockTodos = [
      { id: "1", text: "Buy groceries", completed: false },
      { id: "2", text: "Finish project", completed: false },
    ];

    (useTodoStore as unknown as jest.Mock).mockImplementation((selector) =>
        selector({
          todos: mockTodos,  
        })
      );

    render(
      <TodoList
        searchText="project"
        filterText={FILTER_OPTIONS.CLEAR}
        sortText={SORT_OPTIONS.NEWEST}
        setOpenUpdateModal={mockSetOpenUpdateModal}
        setUpdateTaskInfo={mockSetUpdateTaskInfo}
      />
    );

    expect(screen.getByText("Finish project")).toBeInTheDocument();
    expect(screen.queryByText("Buy groceries")).not.toBeInTheDocument();
  });
});
