import styled from "styled-components";
import "../../styles/global.scss";
import AddIcon from "@mui/icons-material/Add";

interface TodoButtonProps {
  label: string;
  onClick: () => void;
}

const ButtonContainer = styled.div`
  display: flex;
  justify-content: flex-end;
  padding: 10px;
  align-items: center;
  position: relative;
  font-size: 16px;
`;

const StyledButton = styled.button`
  background: var(--primary-button);
  display: flex;
  align-items: center;
  color: var(--text-color);;
  border-radius: 5px;
  font-size: 16px;
  padding: 10px 16px;
  border: none;
  cursor: pointer;
  position: absolute;
  right: 10px;
  bottom: 10px;

  &:hover {
    background: #0057c2;
  }
`;

const StyledAddIcon = styled(AddIcon)`
  color: var(--text-color);;
  margin-left: 8px;
  font-size: 20px;
`;

const TodoButton: React.FC<TodoButtonProps> = ({ label, onClick }) => {
  return (
    <ButtonContainer>
      <StyledButton onClick={onClick}>
        {label}
        <StyledAddIcon />
      </StyledButton>
    </ButtonContainer>
  );
};

export default TodoButton;
