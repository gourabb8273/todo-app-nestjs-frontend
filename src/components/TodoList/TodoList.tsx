import styled from "styled-components";
import TodoListItem from "../TodoListItem/TodoListItem";
import { useTodoStore } from "../../store/todoStore";
import { TodoItem } from "../../store/todoStore";
import { FILTER_OPTIONS } from "../../constants/FilterConstant";
import { SORT_OPTIONS } from "../../constants/SortConstant";

const TodoListContainer = styled.div`
  padding: 10px;
  max-height: 900px;
  height: 60%;
  justify-content: center;
`;

const EmptyStateWrapper = styled.div`
  display: flex;
  justify-content: center;
  width: 100%;
  align-item: center;
  padding: 20px;
`;

const TodoListBodyContainer = styled.div`
  display: flex;
  padding: 10px;
  flex-direction: column;
`;

interface TodoListProps {
  searchText: string;
  filterText: string;
  sortText: string;
  setOpenUpdateModal: React.Dispatch<React.SetStateAction<boolean>>;
  setUpdateTaskInfo: React.Dispatch<
    React.SetStateAction<{ id: string; text: string } | null>
  >;
}

const TodoList: React.FC<TodoListProps> = ({
  searchText,
  filterText,
  sortText,
  setOpenUpdateModal,
  setUpdateTaskInfo,
}) => {
  const todoData = useTodoStore((state) => state.todos);
  let processedTodos = todoData;
  if (filterText !== FILTER_OPTIONS.CLEAR) {
    processedTodos = processedTodos.filter((todo: TodoItem) => {
      if (filterText === FILTER_OPTIONS.COMPLETED) {
        return todo.completed;
      } else if (filterText === FILTER_OPTIONS.INCOMPLETE) {
        return !todo.completed;
      }
      return true;
    });
  }

  processedTodos = processedTodos.filter((todo: TodoItem) =>
    todo.text.toLowerCase().includes(searchText.toLowerCase())
  );

  if (sortText === SORT_OPTIONS.NEWEST) {
    processedTodos = [...processedTodos].reverse();
  }
  return (
    <>
      <TodoListContainer>
        {processedTodos.length > 0 ? (
          <TodoListBodyContainer>
            <TodoListItem
              todoData={processedTodos}
              setOpenUpdateModal={setOpenUpdateModal}
              setUpdateTaskInfo={setUpdateTaskInfo}
            />
          </TodoListBodyContainer>
        ) : (
          <EmptyStateWrapper>
            <p>Input your first shared to-do</p>
          </EmptyStateWrapper>
        )}
      </TodoListContainer>
    </>
  );
};

export default TodoList;
