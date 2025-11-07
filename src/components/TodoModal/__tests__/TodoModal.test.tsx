import { render, screen, fireEvent } from "@testing-library/react";
import TodoModal from "../TodoModal";
import "@testing-library/jest-dom";

describe("TodoModal component", () => {
  const mockHandleAction = jest.fn();
  const mockCloseModal = jest.fn();


  test("does not render when isOpen is false", () => {
    render(
      <TodoModal
        isOpen={false}
        closeModal={mockCloseModal}
        title="Add Task"
        actionLabel="Add"
        handleAction={mockHandleAction}
      />
    );

    const modalElement = screen.queryByText(/add task/i);
    expect(modalElement).not.toBeInTheDocument();
  });

  test("renders when isOpen is true", () => {
    render(
      <TodoModal
        isOpen={true}
        closeModal={mockCloseModal}
        title="Add Task"
        actionLabel="Add"
        handleAction={mockHandleAction}
      />
    );

    const titleElement = screen.getByText(/add task/i);
    expect(titleElement).toBeInTheDocument();
  });
  test("renders the correct action label", () => {
    render(
      <TodoModal
        isOpen={true}
        closeModal={mockCloseModal}
        title="Add Task"
        actionLabel="Submit"
        handleAction={mockHandleAction}
      />
    );

    const actionButton = screen.getByRole("button", { name: /submit/i });
    expect(actionButton).toBeInTheDocument();
  });
   
  test("calls closeModal when Cancel button is clicked", () => {
    render(
      <TodoModal
        isOpen={true}
        closeModal={mockCloseModal}
        title="Add Task"
        actionLabel="Add"
        handleAction={mockHandleAction}
      />
    );

    const cancelButton = screen.getByRole("button", { name: /cancel/i });
    fireEvent.click(cancelButton);
    expect(mockCloseModal).toHaveBeenCalledTimes(1);
  });

  test("updates text area when input is changed", () => {
    render(
      <TodoModal
        isOpen={true}
        closeModal={mockCloseModal}
        title="Add Task"
        actionLabel="Add"
        handleAction={mockHandleAction}
      />
    );

    const textarea = screen.getByPlaceholderText("Enter Description");
    fireEvent.change(textarea, { target: { value: "New Task Description" } });

    expect(textarea).toHaveValue("New Task Description");
  });

})