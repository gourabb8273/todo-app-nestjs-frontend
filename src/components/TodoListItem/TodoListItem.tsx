import styled from "styled-components";
import { Checkbox } from "@mui/material";
import { TodoItem, useTodoStore } from "../../store/todoStore";

const TodoItemsContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  margin: 5px;
`;

const CheckBoxContainer = styled.div`
  display: flex;
  flex: 1;
  align-items: center;
`;

const TaskNameContainer = styled.div`
  display: flex;
  color: var(--text-color);;
  flex: 10;
  flex-direction: column;
  align-items: flex-start;
`;

const TaskDateContainer = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
`;

const TaskCreatedName = styled.p`
  margin: 0;
  padding: 0;
`;

const CustomCheckbox = styled(Checkbox)`
  && {
    color: var(--text-color);;
    padding: 0;
    border-radius: 4px;
    &.Mui-checked {
      color: var(--text-color);;
    }
  }
`;

interface TodoListItemProps {
  todoData: TodoItem[];
  setOpenUpdateModal: React.Dispatch<React.SetStateAction<boolean>>;
  setUpdateTaskInfo: React.Dispatch<
    React.SetStateAction<{ id: string; text: string } | null>
  >;
}

const TodoListItem: React.FC<TodoListItemProps> = ({
  todoData,
  setOpenUpdateModal,
  setUpdateTaskInfo,
}) => {
  const handleUpdateModal = (taskText: string, id: string): void => {
    setOpenUpdateModal(true);
    setUpdateTaskInfo({ id, text: taskText });
  };

  const toggleTodo = useTodoStore((state) => state.toggleTodo);
  const handleCheckboxChange = (id: string): void => {
    toggleTodo(id);
  };

  return (
    <>
      {todoData.map((todo, index) => (
        <TodoItemsContainer key={index}>
          <CheckBoxContainer>
            <CustomCheckbox
              checked={todo.completed}
              onChange={() => handleCheckboxChange(todo.id)}
            />
          </CheckBoxContainer>
          <TaskNameContainer
            onClick={() => handleUpdateModal(todo.text, todo.id)}
          >
            <TaskCreatedName>{todo.createdBy}</TaskCreatedName>
            <p>{todo.text}</p>
          </TaskNameContainer>
          <TaskDateContainer>
            <p>{todo.createdAt}</p>
          </TaskDateContainer>
        </TodoItemsContainer>
      ))}
    </>
  );
};

export default TodoListItem;
