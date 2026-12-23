import { Container } from "@/App.styles.js";
import Sidebar from "@/components/sidebar/sidebar.component";
import Content from "@/components/content/content.component";

import Navbar from "@/components/navbar/navbar.component.jsx";
import {
  BodyContainer,
  SidebarContainer,
  SidebarMenu,
  SidebarBody,
} from "./App.styles.js";
import { useState } from "react";

function App() {
  const [isOpen, setIsOpen] = useState(true);

  const handleSidebarToggle = () => {
    setIsOpen(!isOpen);
  };

  return (
    <Container>
      <Navbar />
      <BodyContainer $isSidebarOpen={isOpen}>
        <SidebarContainer>
          <SidebarMenu>
            <span className="material-symbols-outlined">filter_alt</span>
            <span
              className="material-symbols-outlined"
              onClick={handleSidebarToggle}
            >
              {isOpen ? "keyboard_double_arrow_left" : "double_arrow"}
            </span>
          </SidebarMenu>
          {isOpen && <SidebarBody>Sidebar body</SidebarBody>}
        </SidebarContainer>
        <Content />
      </BodyContainer>
    </Container>
  );
}

export default App;
