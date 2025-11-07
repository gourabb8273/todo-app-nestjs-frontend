import styled from "styled-components";
import React, { useState } from "react";
import { Search } from "@mui/icons-material";
import TuneIcon from "@mui/icons-material/Tune";
import SwapVertIcon from "@mui/icons-material/SwapVert";
import "../../styles/global.scss";
import { FILTER_LABEL, FILTER_OPTIONS } from "../../constants/FilterConstant";
import { SORT_LABEL, SORT_OPTIONS } from "../../constants/SortConstant";

interface TodoInputHeaderProps {
  searchText: string;
  setSearchText: React.Dispatch<React.SetStateAction<string>>;
  filterText: string;
  setFilterText: React.Dispatch<React.SetStateAction<string>>;
  sortText: string;
  setSortText: React.Dispatch<React.SetStateAction<string>>;
}

interface FilterWrapperProps {
  active?: string;
}

interface SortWrapperProps {
  active?: string;
}

const InputHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
`;

const SearchWrapper = styled.div`
  display: flex;
  padding-left: 0px;
  align-items: center;
  position: relative;
  width: 370px;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 6px 10px 6px 60px;
  font-size: 20px;
  border-radius: 3px;
  color: var(--text-color);
  background-color: var(--input-background);
  border: none;
  outline: none;

  &::placeholder {
    color: #aaa;
    font-size: 20px;
  }
  &:focus {
    font-size: 20px;
    border: 1px solid #466aa133;
  }
`;

const SearchIconWrapper = styled.div`
  position: absolute;
  top: -8px;
  color: var(--text-color);
  padding: 12px 20px;
  width: 16px;
  height: 16px;
  & > svg {
    font-size: 30px;
    color: var(--text-color);
    stroke-width: 2;
  }
`;

const FilterSortWrapper = styled.div`
  display: flex;
  align-items: center;
  font-size: 16px;
  gap: 20px;
  position: relative;
`;

const FilterItem = styled.div<FilterWrapperProps>`
  display: flex;
  align-items: center;
  background-color: ${({ active }) =>
    active ? "var(--secondary-button)" : "transparent"};
  color: var(--text-color);
  border-radius: 5px;
  padding: 0px 10px;
  font-size: 16px;
`;

const SortItem = styled.div<SortWrapperProps>`
  display: flex;
  position: relative;
  align-items: center;
  background-color: ${({ active }) =>
    active ? "var(--secondary-button)" : "transparent"};
  color: var(--text-color);
  border-radius: 5px;
  padding: 0px 10px;
  font-size: 16px;
`;

const IconWrapper = styled.div`
  display: flex;
  align-items: center;
  margin-right: 5px;
`;

const StyledFilterList = styled(TuneIcon)`
  color: var(--text-color);
  font-size: 20px;
`;

const StyledSort = styled(SwapVertIcon)`
  color: var(--text-color);
  font-size: 20px;
`;

const FilterDropdownWrapper = styled.div`
  position: absolute;
  top: 80%;
  left: 0;
  background-color: #000;
  padding: 10px;
  border-radius: 4px;
  margin-top: 5px;
  min-width: 150px;
  z-index: 1000;
`;

const SortDropdownWrapper = styled.div`
  position: absolute;
  top: 80%;
  left: 0;
  background-color: #000;
  padding: 10px;
  border-radius: 4px;
  margin-top: 5px;
  min-width: 150px;
  z-index: 1000;
`;

const DropdownItem = styled.div`
  padding: 8px;
  cursor: pointer;
  color: var(--text-color);
  &:hover {
    background-color: #333;
  }
`;

const TextHeader = styled.p`
  margin: 0;
  padding: 2px;
`;

const TodoInputHeader: React.FC<TodoInputHeaderProps> = ({
  searchText,
  setSearchText,
  filterText,
  setFilterText,
  sortText,
  setSortText,
}) => {
  const [filterDropdownVisible, setFilterDropdownVisible] =
    useState<boolean>(false);
  const [sortDropdownVisible, setSortDropdownVisible] =
    useState<boolean>(false);

  const toggleFilterDropdown = (): void => {
    setFilterDropdownVisible(!filterDropdownVisible);
    setSortDropdownVisible(false);
  };

  const selectFilter = (state: string): void => {
    if (state == FILTER_OPTIONS.CLEAR) setFilterText("");
    else setFilterText(state);
  };

  const toggleSortDropdown = (): void => {
    setSortDropdownVisible(!sortDropdownVisible);
    setFilterDropdownVisible(false);
  };

  const selectSort = (state: string): void => {
    if (state == SORT_OPTIONS.CLEAR) setSortText("");
    else setSortText(state);
    setSortDropdownVisible(false);
  };

  return (
    <InputHeader>
      <SearchWrapper>
        <SearchIconWrapper>
          <Search />
        </SearchIconWrapper>
        <SearchInput
          placeholder="Search Tasks"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </SearchWrapper>
      <FilterSortWrapper>
        <FilterItem
          onClick={toggleFilterDropdown}
          active={filterDropdownVisible || !!filterText ? "true" : undefined}
        >
          <IconWrapper>
            <StyledFilterList />
          </IconWrapper>
          <TextHeader>
            {FILTER_LABEL} {filterText && `: ${filterText}`}
          </TextHeader>
          {filterDropdownVisible && (
            <FilterDropdownWrapper>
              <DropdownItem
                onClick={() => selectFilter(FILTER_OPTIONS.COMPLETED)}
              >
                {FILTER_OPTIONS.COMPLETED}
              </DropdownItem>
              <DropdownItem
                onClick={() => selectFilter(FILTER_OPTIONS.INCOMPLETE)}
              >
                {FILTER_OPTIONS.INCOMPLETE}
              </DropdownItem>
              <DropdownItem onClick={() => selectFilter(FILTER_OPTIONS.CLEAR)}>
                {FILTER_OPTIONS.CLEAR}
              </DropdownItem>
            </FilterDropdownWrapper>
          )}
        </FilterItem>
        <SortItem onClick={toggleSortDropdown} 
         active={sortDropdownVisible || !!sortText ? "true" : undefined}
        >
          <IconWrapper>
            <StyledSort />
          </IconWrapper>
          <TextHeader>
            {SORT_LABEL} {sortText && `: ${sortText}`}
          </TextHeader>
          {sortDropdownVisible && (
            <SortDropdownWrapper>
              <DropdownItem onClick={() => selectSort(SORT_OPTIONS.NEWEST)}>
                {SORT_OPTIONS.NEWEST}
              </DropdownItem>
              <DropdownItem onClick={() => selectSort(SORT_OPTIONS.OLDEST)}>
                {SORT_OPTIONS.OLDEST}
              </DropdownItem>
              <DropdownItem onClick={() => selectSort(SORT_OPTIONS.CLEAR)}>
                {SORT_OPTIONS.CLEAR}
              </DropdownItem>
            </SortDropdownWrapper>
          )}
        </SortItem>
      </FilterSortWrapper>
    </InputHeader>
  );
};

export default TodoInputHeader;
