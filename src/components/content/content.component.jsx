import { BriefcaseBusiness } from "lucide-react";
import { Shovel } from "lucide-react";
import { Factory } from "lucide-react";
import { House } from "lucide-react";
import { DOCUMENTS_URBANISME as documentsList } from "../../constants/communes";

const Content = () => {
  return (
    <div className="bg-[#f3f6f4] w-full p-6">
      <div className="text-2xl font-bold text-[#102c26]">
        Matrice des documents d'urbanisme
      </div>
      <div className="mt-6 font-semibold">Chiffres clés</div>
      <div className="mt-2 grid grid-cols-4 gap-4">
        <div className="rounded-lg border border-gray-200 bg-white p-4 flex gap-x-8">
          <div className="bg-[#afe1bf] rounded-full p-2 h-12 w-12 flex items-center justify-center">
            <House />
          </div>
          <div>
            <div>Zone résidentielle</div>
            <div>725.54 Ha</div>
          </div>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-4 flex gap-x-8">
          <div className="bg-[#afe1bf] rounded-full p-2 h-12 w-12 flex items-center justify-center">
            <Factory />
          </div>
          <div>
            <div>Zone d'activités</div>
            <div>158.34 Ha</div>
          </div>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-4 flex gap-x-8">
          <div className="bg-[#afe1bf] rounded-full p-2 h-12 w-12 flex items-center justify-center">
            <BriefcaseBusiness />
          </div>
          <div>
            <div>Zone de projets</div>
            <div>80.91 Ha</div>
          </div>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-4 flex gap-x-8">
          <div className="bg-[#afe1bf] rounded-full p-2 h-12 w-12 flex items-center justify-center">
            <Shovel />
          </div>
          <div>
            <div>Zone ouverte à l'urbanisation</div>
            <div>321.6 Ha</div>
          </div>
        </div>
      </div>
      <div className="mt-4 rounded-lg border border-gray-200 bg-white p-4">
        <div className="flex items-center justify-between">
          <div className="font-semibold">Liste des documents d'urbanisme</div>
          <button className="rounded border border-gray-200 text-[#102c26] p-2 hover:bg-[#102c26] hover:text-white">
            Exporter la matrice vers Excel
          </button>
        </div>
        <table className="w-full mt-4 text-center">
          <thead className="border-b border-[#dfe6e1] bg-[#f3f6f3] [&_th]:px-6 [&_th]:py-2">
            <tr className="px-4 py-2">
              <th className="border border-gray-300">ID_Document</th>
              <th className="border border-gray-300">TYPE</th>
              <th className="border border-gray-300">VERSION</th>
              <th className="border border-gray-300">EST_EN_VIGUEUR</th>
              <th className="border border-gray-300">ID_COMMUNE</th>
              <th className="border border-gray-300">NUMERO_DECRET</th>
              <th className="border border-gray-300">DATE_DECRET</th>
              <th className="border border-gray-300">
                NUMERO_BULLETIN_OFFICIEL
              </th>
              <th className="border border-gray-300">DATE_BULLETIN_OFFICIEL</th>
            </tr>
          </thead>
          <tbody>
            {documentsList.map((document) => (
              <tr key={document.id_document_urbanisme}>
                <td className="border border-gray-300">
                  {document.id_document_urbanisme}
                </td>
                <td className="border border-gray-300">{document.type}</td>
                <td className="border border-gray-300">{document.version}</td>
                <td className="border border-gray-300">
                  {document.est_en_vigueur ? "Oui" : "Non"}
                </td>
                <td className="border border-gray-300">
                  {document.id_commune}
                </td>
                <td className="border border-gray-300">
                  {document.numero_decret}
                </td>
                <td className="border border-gray-300">
                  {document.date_decret}
                </td>
                <td className="border border-gray-300">
                  {document.numero_bulletin_officiel}
                </td>
                <td className="border border-gray-300">
                  {document.date_bulletin_officiel}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Content;
