import { render ,screen, fireEvent } from "@testing-library/react";
import TodoButton from "../TodoButton";
import "@testing-library/jest-dom";

describe("TodoButton component",() =>{

    test("render the button correctly",()=>{
        render(<TodoButton label="Add task" onClick={()=> {}}/>)
        const buttonElement = screen.getByRole("button", {name: /add task/i});
        expect(buttonElement).toBeInTheDocument()
    })

    test("calls onClick function when clicked", () => {
        const onClickMock = jest.fn();
        render(<TodoButton label="Add task" onClick={onClickMock} />);
        
        const buttonElement = screen.getByRole("button", { name: /add task/i });
        
        fireEvent.click(buttonElement);
        expect(onClickMock).toHaveBeenCalledTimes(1);
      });

      test("renders button with correct label", () => {
        render(<TodoButton label="Submit" onClick={() => {}} />);
        
        const buttonElement = screen.getByRole("button", { name: /submit/i });
        expect(buttonElement).toBeInTheDocument();
      });

})