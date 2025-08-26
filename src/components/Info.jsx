import {MdVerified} from "react-icons/md";

const Info = () => {
    return (
        <>
            <div className="relative z-10 border-1 border-x-0 border-b-0 border-[#1c1c1f] p-2 w-full bg-transparent">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold inline-flex items-center gap-2 text-white">
                    Rãhûl ß
                    <span className="text-blue-500">
                        <MdVerified className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                    </span>
                </h1>
            </div>
            <div className="relative z-10 border-1 border-x-0 border-b-0 border-[#1c1c1f] p-2 w-full bg-transparent">
                <p className="text-xs sm:text-sm text-zinc-300">Software Developer</p>
            </div>
        </>
    );
};

export default Info;
