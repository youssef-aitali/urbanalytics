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
        <div>
          <div className="flex flex-col justify-between">
            <Funnel />
            <div onClick={handleSidebarToggle}>
              {isOpen ? <ChevronsLeft /> : <ChevronsRight />}
            </div>
          </div>
          {isOpen && <SidebarBody>Sidebar body</SidebarBody>}
        </div>
        <Content />
      </BodyContainer>
    </Container>
  );
}

export default App;
