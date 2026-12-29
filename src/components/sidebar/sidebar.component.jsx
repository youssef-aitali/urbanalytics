import { useState } from "react";
import { Funnel } from "lucide-react";
import { ChevronsRight } from "lucide-react";
import { ChevronsLeft } from "lucide-react";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);

  const handleSidebarToggle = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="flex shadow-[6px_0_8px_-8px_rgba(0,0,0,0.4)] text-white">
      <div className="flex flex-col justify-between w-10 items-center bg-[#afe1bf] text-[#102c26] py-2">
        <Funnel />
        <div onClick={handleSidebarToggle}>
          {isOpen ? <ChevronsLeft /> : <ChevronsRight />}
        </div>
      </div>
      {isOpen && (
        <div className="bg-[#102c26] w-64 p-4">
          <h4>Filtre des documents</h4>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
