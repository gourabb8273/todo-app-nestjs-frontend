import "./App.css";
import styled from "styled-components";
import React, { useState } from "react";
import TodoInputHeader from "./components/TodoInputHeader/TodoInputHeader";
import TodoList from "./components/TodoList/TodoList";
import TodoButton from "./components/TodoButton/TodoButton";
import TodoModal from "./components/TodoModal/TodoModal";
import { useTodoStore, TodoStore } from "./store/todoStore";
import "../src/styles/global.scss";

const TodoContainer = styled.div`
  min-width: 50%;
  padding: 50px;
  max-width: 800px;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const TitleWrapper = styled.div`
  justify-content: center;
  display: flex;
  padding: 10px;
  font-size: 22px;
  font-weight: 500;
`;

const App: React.FC = () => {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState<boolean>(false);
  const [searchText, setSearchText] = useState<string>("");
  const [updateTaskInfo, setUpdateTaskInfo] = useState<{
    id: string;
    text: string;
  } | null>(null);

  const [filterText, setFilterText] = useState<string>("");
  const [sortText, setSortText] = useState<string>("");

  const openCreateModal = () => setIsCreateModalOpen(true);
  const closeCreateModal = () => setIsCreateModalOpen(false);

  const openUpdateModal = () => setIsUpdateModalOpen(true);
  const closeUpdateModal = () => setIsUpdateModalOpen(false);

  const addTodo = useTodoStore((state: TodoStore) => state.addTodo);
  const editTodo = useTodoStore((state: TodoStore) => state.editTodo);

  const handleModalSubmit = (text: string) => {
    if (text.trim()) {
      if (isUpdateModalOpen && updateTaskInfo) {
        editTodo(updateTaskInfo.id, text);
      } else if (isCreateModalOpen) {
        addTodo(text, "John Wick"); // Will be fetched from session cookies
      }
    }
  };

  return (
    <>
      <TodoContainer>
        <TitleWrapper>To-Do</TitleWrapper>
        <TodoInputHeader
          searchText={searchText}
          setSearchText={setSearchText}
          filterText={filterText}
          setFilterText={setFilterText}
          sortText={sortText}
          setSortText={setSortText}
        />
        <TodoList
          searchText={searchText}
          filterText={filterText}
          sortText={sortText}
          setOpenUpdateModal={openUpdateModal}
          setUpdateTaskInfo={setUpdateTaskInfo}
        />
        <TodoButton label="Create New" onClick={openCreateModal} />
        {isCreateModalOpen && (
          <TodoModal
            isOpen={isCreateModalOpen}
            handleAction={handleModalSubmit}
            actionLabel="Create"
            closeModal={closeCreateModal}
            title="Create New To-Do"
          />
        )}
        {isUpdateModalOpen && (
          <TodoModal
            isOpen={isUpdateModalOpen}
            handleAction={handleModalSubmit}
            actionLabel="Update"
            textContent={updateTaskInfo?.text}
            closeModal={closeUpdateModal}
            title="Update New To-Do"
          />
        )}
      </TodoContainer>
    </>
  );
};

export default App;
