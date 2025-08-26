import React from "react";
import Navbar from "./Navbar";
import ImagePanel from "./ImagePanel";
import Info from "./Info";
import LooseInfo from "./LooseInfo";
import Social from "./Social";
import Summary from "./Summary";
import Skills from "./Skills";

const Content = () => {
    return (
        <>
            <div className="mx-auto w-full relative z-10 pt-4">
                <Navbar />
                <p className="text-xs sm:text-sm text-neutral-800">border-2 border-[#1c1c1f] rounded-full p-1</p>

                <div className="flex bg-transparent items-stretch border-t-2 border-[#1c1c1f]">
                    <div className="flex-shrink-0 flex items-end">
                        <ImagePanel />
                    </div>

                    <div className="flex flex-col w-full h-[120px] sm:h-[150px] md:h-[155px] lg:h-[160px]">
                        <div className="flex-1 h-full">
                            <LooseInfo />
                        </div>
                        <div className="flex-shrink-0">
                            <Info />
                        </div>
                    </div>
                </div>

                {/* Pattern Divider */}
                <div className="relative -mx-[5.55%] sm:-mx-[21.42%] md:-mx-[33.33%] border-y-2 border-[#1c1c1f]">
                    <div className="h-[40px] w-full">
                        <div
                            className="absolute left-0 right-0 h-full
                            bg-[repeating-linear-gradient(315deg,var(--pattern-foreground)_0,var(--pattern-foreground)_1px,transparent_0,transparent_50%)] 
                            bg-size-[6px_6px] sm:bg-size-[8px_8px] md:bg-size-[10px_10px] 
                            [--pattern-foreground:#1c1c1f]/80
                        "
                        />
                    </div>
                </div>

                <Summary />

                <Social />

                {/* Pattern Divider */}
                <div className="relative -mx-[5.55%] sm:-mx-[21.42%] md:-mx-[33.33%] border-y-2 border-[#1c1c1f] mt-4">
                    <div className="h-[40px] w-full">
                        <div className="absolute left-0 right-0 h-full bg-[radial-gradient(var(--pattern-foreground)_1px,transparent_1px)] bg-size-[10px_10px] [--pattern-foreground:#1c1c1f]" />
                    </div>
                </div>

                <Skills />

                <p className="mt-10">Hi Rahul</p>
            </div>
        </>
    );
};

export default Content;
