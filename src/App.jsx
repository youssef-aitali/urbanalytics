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
import { Funnel } from "lucide-react";
import { ChevronsRight } from "lucide-react";
import { ChevronsLeft } from "lucide-react";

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
            <Funnel />
            <div
              
              onClick={handleSidebarToggle}
            >
              {isOpen ? <ChevronsLeft /> : <ChevronsRight />}
            </div>
          </SidebarMenu>
          {isOpen && <SidebarBody>Sidebar body</SidebarBody>}
        </SidebarContainer>
        <Content />
      </BodyContainer>
    </Container>
  );
}

export default App;
