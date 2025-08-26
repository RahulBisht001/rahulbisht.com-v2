import Link from "next/link";
import {RiArrowRightUpLine} from "react-icons/ri";

const SocialCard = ({name, url, icon, username}) => (
    <Link
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-between group bg-zinc-800/30 hover:bg-transparent transition-all duration-300 p-4 w-full sm:border-none border-y-2 border-[#1c1c1f] cursor-pointer  hover:scale-[0.98]"
    >
        {/* // debug: border-yellow-500/20 for smaller screens */}
        <div className="flex items-center gap-3">
            <div className="relative">
                <img
                    src={icon}
                    alt={name}
                    className="w-12 h-12 rounded-xl transition-transform duration-300 group-hover:scale-110"
                />
            </div>
            <div className="text-sm">
                <h3 className="text-white">{name}</h3>
                <p className="text-gray-400">{username}</p>
            </div>
        </div>
        <RiArrowRightUpLine
            size={20}
            className="text-gray-400 transform transition-all duration-300 group-hover:translate-x-1 group-hover:translate-y-[-4px]"
        />
    </Link>
);

const Social = () => {
    return (
        <div className="relative mt-5">
            {/* Overlay div with green border */}
            <div className="absolute inset-0 -z-10 pointer-events-none hidden md:grid grid-cols-2 gap-4 px-8 -mx-8">
                <div className="border-r-2 border-[#1c1c1f]"></div>
                <div className="border-l-2 border-[#1c1c1f]"></div>
            </div>

            {/* Main content with red borders */}
            <div className="relative z-10 flex flex-col gap-4">
                <div className="flex flex-wrap gap-4 w-full md:border-y-2 md:border-[#1c1c1f]">
                    {/* // debug: border-red-500/20 for smaller screens */}
                    <div className="w-full md:w-[calc(50%-0.5rem)]">
                        <SocialCard
                            name="LinkedIn"
                            url="https://linkedin.com/in/RahulB001"
                            icon="/Linkedin_logo.png"
                            username="RahulB001"
                        />
                    </div>
                    <div className="w-full md:w-[calc(50%-0.5rem)]">
                        <SocialCard
                            name="GitHub"
                            url="https://github.com/RahulBisht001"
                            icon="/Github_Logo.png"
                            username="RahulB001"
                        />
                    </div>
                </div>

                <div className="flex flex-wrap gap-4 w-full md:border-y-2 md:border-[#1c1c1f]">
                    {/* // debug: border-red-500/20 for smaller screens */}
                    <div className="w-full md:w-[calc(50%-0.5rem)]">
                        <SocialCard
                            name="X"
                            url="https://x.com/Twts_RahulB"
                            icon="/X_logo.png"
                            username="@Twts_RahulB"
                        />
                    </div>
                    <div className="w-full md:w-[calc(50%-0.5rem)]">
                        <SocialCard
                            name="X"
                            url="https://x.com/Twts_RahulB"
                            icon="/X_logo.png"
                            username="@Twts_RahulB"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Social;
