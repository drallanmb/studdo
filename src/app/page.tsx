import { AgePaths } from "@/components/sites/studdo-com-br-1bb663fb/root-8a5edab2/AgePaths";
import { FamilySchool } from "@/components/sites/studdo-com-br-1bb663fb/root-8a5edab2/FamilySchool";
import { StuddoDemo } from "@/components/sites/studdo-com-br-1bb663fb/root-8a5edab2/StuddoDemo";
import { StuddoFaq } from "@/components/sites/studdo-com-br-1bb663fb/root-8a5edab2/StuddoFaq";
import { StuddoFeatures } from "@/components/sites/studdo-com-br-1bb663fb/root-8a5edab2/StuddoFeatures";
import { StuddoFinal } from "@/components/sites/studdo-com-br-1bb663fb/root-8a5edab2/StuddoFinal";
import { StuddoPlanos } from "@/components/sites/studdo-com-br-1bb663fb/root-8a5edab2/StuddoPlanos";
import { StuddoHero } from "@/components/sites/studdo-com-br-1bb663fb/root-8a5edab2/StuddoHero";

export default function Home() {
  return (
    <>
      <a
        className="tactile fixed left-4 top-4 z-50 -translate-y-24 rounded-lg bg-white px-4 py-3 font-black focus:translate-y-0"
        href="#conteudo"
      >
        Pular para o conteúdo
      </a>
      <StuddoHero />
      <main id="conteudo">
        <StuddoFeatures />
        <StuddoDemo />
        <AgePaths />
        <FamilySchool />
        <StuddoPlanos />
        <StuddoFaq />
      </main>
      <StuddoFinal />
    </>
  );
}
