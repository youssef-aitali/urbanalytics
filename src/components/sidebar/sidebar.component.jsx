import { useState } from "react";
import { Funnel } from "lucide-react";
import { ChevronsRight } from "lucide-react";
import { ChevronsLeft } from "lucide-react";
import {
  PROVINCES as provincesList,
  COMMUNES as communesList,
} from "@/constants/communes";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [modeAnnee, setModeAnnee] = useState("annee");

  const [type, setType] = useState("");
  const [version, setVersion] = useState("");
  const [opposabilite, setOpposabilite] = useState("");
  const [province, setProvince] = useState("");
  const [commune, setCommune] = useState("");
  const [annee, setAnnee] = useState("");
  const [periode, setPeriode] = useState({ de: "", a: "" });

  const handleSidebarToggle = () => {
    setIsOpen(!isOpen);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({
      type,
      version,
      opposabilite,
      province,
      commune,
      annee,
      periode,
    });
  };

  const handleResetFilters = () => {
    setType("");
    setVersion("");
    setOpposabilite("");
    setProvince("");
    setCommune("");
    setAnnee("");
    setPeriode({ de: "", a: "" });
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
          <form className="flex flex-col gap-3 mt-6" onSubmit={handleSubmit}>
            <label className="flex flex-col gap-1 text-sm">
              Type
              <select
                name="type"
                className="rounded border p-1 bg-[#22493E]"
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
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
                value={version}
                onChange={(e) => setVersion(e.target.value)}
              >
                <option value="">Toutes les versions</option>
                <option value="Homologation">Homologation</option>
                <option value="EP-DC">EP-DC</option>
              </select>
            </label>

            <label className="flex flex-col gap-1 text-sm">
              Opposabilité
              <select
                name="opposabilite"
                className="rounded border p-1 bg-[#22493E]"
                value={opposabilite}
                onChange={(e) => setOpposabilite(e.target.value)}
              >
                <option value="">Tous les statuts</option>
                <option value="PA">En vigueur</option>
                <option value="PDAR">Caduc</option>
              </select>
            </label>

            <label className="flex flex-col gap-1 text-sm">
              Province
              <select
                name="province"
                className="rounded border p-1 bg-[#22493E]"
                value={province}
                onChange={(e) => setProvince(e.target.value)}
              >
                <option value="">Tous les provinces</option>
                {provincesList.map((province) => (
                  <option key={province.code} value={province.nom_fr}>
                    {province.nom_fr}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1 text-sm">
              Commune
              <select
                name="commune"
                className="rounded border p-1 bg-[#22493E]"
                value={commune}
                onChange={(e) => setCommune(e.target.value)}
              >
                <option value="">Toutes les communes</option>
                {communesList
                  .filter(
                    (commune) =>
                      commune.code_prov ===
                      provincesList.find((p) => p.nom_fr === province)?.code,
                  )
                  .sort((a, b) => a.nom_fr.localeCompare(b.nom_fr))
                  .map((commune) => (
                    <option key={commune.code_comm} value={commune.nom_fr}>
                      {commune.nom_fr}
                    </option>
                  ))}
              </select>
            </label>

            <label className="flex flex-col gap-1 text-sm">
              Année d'homologation
              <div className="flex gap-2 items-center">
                <input
                  type="radio"
                  name="annee_homologation"
                  id="annee"
                  onChange={() => setModeAnnee("annee")}
                  value={modeAnnee === "annee" ? "annee" : ""}
                  checked={modeAnnee === "annee"}
                />
                <label htmlFor="annee">Année</label>
                <input
                  type="radio"
                  name="annee_homologation"
                  id="periode"
                  onChange={() => setModeAnnee("periode")}
                  value={modeAnnee === "periode" ? "periode" : ""}
                  checked={modeAnnee === "periode"}
                />
                <label htmlFor="periode">Période</label>
              </div>
              {modeAnnee === "annee" ? (
                <label className="flex gap-2 items-center">
                  Année
                  <input
                    type="number"
                    name="annee"
                    className="rounded border p-1 bg-[#22493E] w-24"
                    placeholder="Année"
                    min="1997"
                    max="2200"
                    value={annee}
                    onChange={(e) => setAnnee(e.target.value)}
                  />
                </label>
              ) : (
                <div className="flex gap-2 items-center">
                  <label className="flex gap-1 items-center">
                    De
                    <input
                      type="number"
                      name="annee"
                      className="rounded border p-1 bg-[#22493E] w-24"
                      placeholder="De"
                      min="1997"
                      max="2200"
                      value={periode.de}
                      onChange={(e) =>
                        setPeriode({ ...periode, de: e.target.value })
                      }
                    />
                  </label>
                  <label className="flex gap-1 items-center">
                    A
                    <input
                      type="number"
                      name="annee"
                      className="rounded border p-1 bg-[#22493E] w-24"
                      placeholder="A"
                      min="1997"
                      max="2200"
                      value={periode.a}
                      onChange={(e) =>
                        setPeriode({ ...periode, a: e.target.value })
                      }
                    />
                  </label>
                </div>
              )}
            </label>

            <div className="mt-6 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleResetFilters}
                className="cursor-pointer rounded border px-3 py-1 hover:bg-[#325c53]"
              >
                Réinitialiser
              </button>
              <button
                type="submit"
                className="cursor-pointer rounded px-3 py-1 text-[#102c26] bg-[#afe1bf] hover:bg-[#d8eddf]"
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
