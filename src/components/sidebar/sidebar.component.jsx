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
        <button onClick={handleSidebarToggle}>
          {isOpen ? <ChevronsLeft /> : <ChevronsRight />}
        </button>
      </div>
      {isOpen && (
        <div className="bg-[#102c26] w-64 p-4">
          <div className="text-xl">Filtre des documents</div>
          <form className="flex flex-col gap-3 mt-6">
            <label className="flex flex-col gap-1 text-sm">
              Type
              <select name="type" className="rounded border p-1 bg-[#22493E]">
                <option value="">Tous les types</option>
                <option value="PA">PA</option>
                <option value="PDAR">PDAR</option>
              </select>
            </label>

            <label className="flex flex-col gap-1 text-sm">
              Version
              <select
                name="version"
                className="rounded border p-1 bg-[#22493E]"
              >
                <option value="">Toutes les versions</option>
                <option value="Homologation">Homologation</option>
                <option value="EP-DC">EP-DC</option>
              </select>
            </label>

            <label className="flex items-center gap-2 py-1 text-sm">
              <input type="checkbox" name="est_en_vigueur" />
              En vigueur
            </label>

            <label className="flex flex-col gap-1 text-sm">
              Province
              <select name="type" className="rounded border p-1 bg-[#22493E]">
                <option value="">Tous les provinces</option>
                <option value="Béni Mellal">Béni Mellal</option>
                <option value="Fquih Ben Saleh">Fquih Ben Saleh</option>
                <option value="Azilal">Azilal</option>
                <option value="Khouribga">Khouribga</option>
              </select>
            </label>

            <label className="flex flex-col gap-1 text-sm">
              Commune
              <select name="type" className="rounded border p-1 bg-[#22493E]">
                <option value="">Toutes les communes</option>
                <option value="Béni Mellal">Béni Mellal</option>
                <option value="Fquih Ben Saleh">Fquih Ben Saleh</option>
                <option value="Azilal">Azilal</option>
                <option value="Khouribga">Khouribga</option>
              </select>
            </label>

            <div className="mt-3 flex gap-2">
              <button
                type="button"
                className="cursor-pointer rounded border px-3 py-1"
              >
                Réinitialiser
              </button>
              <button
                type="submit"
                className="cursor-pointer rounded bg-blue-700 px-3 py-1 text-white"
              >
                Appliquer
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
