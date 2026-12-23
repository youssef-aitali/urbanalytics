import styled from "styled-components";

export const Container = styled.div`
  display: grid;
  grid-template-rows: 60px minmax(0, 1fr);
  min-height: 100vh;
`;

export const BodyContainer = styled.div`
  --sidebar-width: ${({ $isSidebarOpen }) =>
    $isSidebarOpen ? "300px" : "40px"};

  display: grid;
  grid-template-columns: var(--sidebar-width) minmax(0, 1fr);
`;

export const SidebarContainer = styled.div`
  --sidebar-width: ${({ $isSidebarOpen }) =>
    $isSidebarOpen ? "300px" : "40px"};

  display: grid;
  grid-template-columns: var(--sidebar-width) minmax(0, 1fr);
  box-shadow: 5px 5px 10px #e6e6e6;
`;

export const SidebarMenu = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  background-color: blue;
`;

export const SidebarBody = styled.div`
  background-color: cyan;
  width: 100%;
`;
