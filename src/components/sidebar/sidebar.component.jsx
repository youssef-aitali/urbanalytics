import { useState } from "react";

import {
  SidebarContainer,
  LogoContainer,
  ToggleButtonContainer,
} from "./sidebar.styles";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);

  const handleSidebarToggle = () => {
    setIsOpen(!isOpen);
  };

  return (
    <SidebarContainer>
      <LogoContainer>Logo</LogoContainer>
      <div>Filter</div>
      <ToggleButtonContainer>
        <button onClick={handleSidebarToggle}>Toggle</button>
      </ToggleButtonContainer>
    </SidebarContainer>
  );
};

export default Sidebar;
