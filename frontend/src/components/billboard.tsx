import { Billboard as BillboardType } from "@/types";

interface BillboardProps {
    data: BillboardType;
}

const Billboard = ({ data }: BillboardProps) => {
    return (
        <div className="p-2 sm:p-4 rounded-xl overflow-hidden">
            <div
                style={{ backgroundImage: `url(${data?.imageUrl})` }}
                className="relative aspect-2.5/1 sm:aspect-3/1 rounded-xl overflow-hidden bg-cover bg-center bg-no-repeat"
            >
                <div className="h-full w-full flex flex-col justify-center items-center text-center gap-y-2 bg-black/30">
                    <div className="font-bold text-xl sm:text-3xl lg:text-4xl sm:max-w-lg max-w-xs text-white drop-shadow-md px-4">
                        {data?.label}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Billboard;