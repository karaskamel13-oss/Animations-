import { ContainerScroll } from "@/components/ui/container-scroll-animation";

export function HeroScrollDemo() {
  return (
    <div className="flex flex-col overflow-hidden pb-[500px] pt-[1000px]">
      <ContainerScroll titleComponent={
        <h1 className="text-4xl font-semibold text-black dark:text-white">
          Unleash the power of<br />
          <span className="text-4xl md:text-[6rem] font-bold mt-1 leading-none">Scroll Animations</span>
        </h1>
      }>
        <div className="flex h-full flex-col justify-center bg-gradient-to-br from-indigo-950 via-violet-900 to-slate-950 p-8 text-white">
          <p className="text-sm uppercase tracking-widest text-violet-200">Scroll demo</p>
          <p className="mt-4 text-3xl font-bold md:text-6xl">A little perspective</p>
        </div>
      </ContainerScroll>
    </div>
  );
}
