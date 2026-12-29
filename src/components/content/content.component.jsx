import { BriefcaseBusiness } from "lucide-react";
import { Shovel } from "lucide-react";
import { Factory } from "lucide-react";
import { House } from "lucide-react";

const Content = () => {
  return (
    <div className="bg-[#f3f6f4] w-full p-6">
      <div className="text-2xl font-bold text-[#102c26]">
        Matrice des documents d'urbanisme
      </div>
      <div className="mt-6 font-semibold">Chiffres clés</div>
      <div className="mt-2 grid grid-cols-4 gap-4">
        <div className="rounded-lg border border-gray-200 bg-white p-4 flex gap-x-8">
          <div>
            <House />
          </div>
          <div>
            <div>Zone résidentielle</div>
            <div>725.54 Ha</div>
          </div>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-4 flex gap-x-8">
          <div>
            <Factory />
          </div>
          <div>
            <div>Zone d'activités</div>
            <div>158.34 Ha</div>
          </div>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-4 flex gap-x-8">
          <div>
            <BriefcaseBusiness />
          </div>
          <div>
            <div>Zone de projets</div>
            <div>80.91 Ha</div>
          </div>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-4 flex gap-x-8">
          <div>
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
          <button className="rounded-lg border border-gray-200 p-2">
            Exporter vers Excel
          </button>
        </div>
        <table class="border-collapse border border-gray-400 ...">
          <thead>
            <tr>
              <th class="border border-gray-300">Document</th>
              <th class="border border-gray-300">Année</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="border border-gray-300">PA Adouz Tamechate</td>
              <td class="border border-gray-300">2015</td>
            </tr>
            <tr>
              <td class="border border-gray-300">PA Afourar</td>
              <td class="border border-gray-300">2021</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Content;
