import { Billboard as BillboardType } from "@/types";

interface BillboardProps {
  data: BillboardType;
}

const Billboard = ({ data }: BillboardProps) => {
  return (
    <div className="p-2 sm:p-4">
      <div
        style={{ backgroundImage: `url(${data?.imageUrl})` }}
        className="relative aspect-2.5/1 sm:aspect-3/1 rounded-3xl overflow-hidden bg-cover bg-center bg-no-repeat border border-[#E8E0D5]"
      >
        <div className="h-full w-full flex flex-col justify-center items-center text-center gap-y-2 bg-[#241914]/40 px-4">
          <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#FAF7F2]/90">
            Colección de Temporada
          </span>
          <h1 className="font-serif text-2xl sm:text-4xl lg:text-5xl sm:max-w-2xl max-w-xs text-[#FAF7F2] drop-shadow-sm leading-tight">
            {data?.label}
          </h1>
        </div>
      </div>
    </div>
  );
};

export default Billboard;