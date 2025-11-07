import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import TodoInputHeader from "../TodoInputHeader";
import { FILTER_OPTIONS } from "../../../constants/FilterConstant";
import { SORT_OPTIONS } from "../../../constants/SortConstant";
import "@testing-library/jest-dom";

describe("TodoInputHeader Component", () => {
  let searchText = "";
  let filterText = "";
  let sortText = "";
  const setSearchText = jest.fn((text) => (searchText = text));
  const setFilterText = jest.fn((text) => (filterText = text));
  const setSortText = jest.fn((text) => (sortText = text));

  beforeEach(() => {
    render(
      <TodoInputHeader
        searchText={searchText}
        setSearchText={setSearchText}
        filterText={filterText}
        setFilterText={setFilterText}
        sortText={sortText}
        setSortText={setSortText}
      />
    );
  });

  test("renders search input", () => {
    const searchInput = screen.getByPlaceholderText("Search Tasks");
    expect(searchInput).toBeInTheDocument();
  });

  test("updates search text on input change", () => {
    const searchInput = screen.getByPlaceholderText("Search Tasks");
    fireEvent.change(searchInput, { target: { value: "test task" } });
    expect(setSearchText).toHaveBeenCalledWith("test task");
  });

  test("opens and selects a filter option", () => {
    const filterButton = screen.getByText(/Filter/i);
    fireEvent.click(filterButton);
    const completedOption = screen.getByText(FILTER_OPTIONS.COMPLETED);
    fireEvent.click(completedOption);
    expect(setFilterText).toHaveBeenCalledWith(FILTER_OPTIONS.COMPLETED);
  });

  test("clears filter option", () => {
    const filterButton = screen.getByText(/Filter/i);
    fireEvent.click(filterButton);
    const clearOption = screen.getByText(FILTER_OPTIONS.CLEAR);
    fireEvent.click(clearOption);
    expect(setFilterText).toHaveBeenCalledWith("");
  });

  test("opens and selects a sort option", () => {
    const sortButton = screen.getByText(/Sort/i);
    fireEvent.click(sortButton);
    const newestOption = screen.getByText(SORT_OPTIONS.NEWEST);
    fireEvent.click(newestOption);
    expect(setSortText).toHaveBeenCalledWith(SORT_OPTIONS.NEWEST);
  });

  test("clears sort option", () => {
    const sortButton = screen.getByText(/Sort/i);
    fireEvent.click(sortButton);
    const clearOption = screen.getByText(SORT_OPTIONS.CLEAR);
    fireEvent.click(clearOption);
    expect(setSortText).toHaveBeenCalledWith("");
  });
});
