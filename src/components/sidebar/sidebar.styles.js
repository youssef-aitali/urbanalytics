import styled from "styled-components";

export const SidebarContainer = styled.div`
  display: grid;
  grid-template-rows: 100px auto 50px;
  box-shadow: 5px 5px 10px #e6e6e6;
  width: ${({ $isOpen }) => ($isOpen ? "250px" : "0")};
  background-color: cyan;
`;

export const LogoContainer = styled.div``;

export const ToggleButtonContainer = styled.div`
  display: flex;
  justify-content: end;
  margin: 8px;
`;
