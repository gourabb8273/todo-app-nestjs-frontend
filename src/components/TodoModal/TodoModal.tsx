import React, { useState } from "react";
import styled from "styled-components";
import CloseIcon from "@mui/icons-material/Close";
import "../../styles/global.scss";

interface TodoModalProps {
  isOpen: boolean;
  closeModal: () => void;
  title: string;
  actionLabel: string;
  textContent?: string;
  handleAction: (text: string) => void;
}

const ModalContainer = styled.div`
  background: #191919;
  border-radius: 3px;
  padding: 24px;
  display: flex;
  width: 25%;
  flex-direction: column;
  gap: 16px;
  max-height: 550px;
  min-height: 170px;
  z-index: 100;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
`;

const ModalHeader = styled.div`
  display: flex;
  align-items: center;
`;

const ModalTitle = styled.h3`
  color: var(--text-color);;
  text-align: center;
  margin-bottom: 10px;
  font-size: 20px;
  font-weight: 500;
`;

const StyledInput = styled.textarea`
  padding: 8px;
  font-family: var(--font-family);
  font-size: 16px;
  background: var(--input-background);
  color: var(--text-color);;
  border-radius: 2px;
  outline: none;
  height: 50px;
  resize: vertical;
`;

const ModalActions = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 16px;
`;

const ActionButton = styled.button`
  padding: 10px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  color: var(--text-color);;
  background: var(--tertiary-button);

  &:hover {
    background: #777;
  }
`;

const CancelButton = styled.button`
  padding: 10px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  color: var(--text-color);;
  background: transparent;

  &:hover {
    text-decoration: underline;
    text-decoration-color: #0e69f2;
  }
`;

const CloseButton = styled(CloseIcon)`
  color: var(--text-color);;
  cursor: pointer;
  margin-left: auto;
`;

const TodoModal: React.FC<TodoModalProps> = ({
  isOpen,
  handleAction,
  closeModal,
  title,
  actionLabel,
  textContent,
}) => {
  const [text, setText] = useState<string>(textContent || "");

  const handleInputChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(event.target.value);
  };

  const handleSubmit = () => {
    if (text.trim()) {
      handleAction(text);
      setText("");
      closeModal();
    }
  };

  if (!isOpen) return null;

  return (
    <ModalContainer>
      <ModalHeader>
        <ModalTitle>{title}</ModalTitle>
        <CloseButton data-testid="close-button" onClick={closeModal} />
      </ModalHeader>

      <StyledInput
        placeholder="Enter Description"
        value={text}
        onChange={handleInputChange}
      />

      <ModalActions>
        <CancelButton onClick={closeModal}>Cancel</CancelButton>
        <ActionButton onClick={handleSubmit}>{actionLabel}</ActionButton>
      </ModalActions>
    </ModalContainer>
  );
};

export default TodoModal;
