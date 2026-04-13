import { Hero } from "@/components/organisms/Hero";
import { Sobre } from "@/components/organisms/Sobre";
import { BentoLayout } from "@/components/organisms/BentoLayout";
import { Ajuda } from "@/components/organisms/Ajuda"

export default function Home() {
  return (
    <main className="flex flex-col gap-24 items-center">
      <Hero />
      <Sobre />
      <BentoLayout />
      <Ajuda />
    </main>
  );
}
