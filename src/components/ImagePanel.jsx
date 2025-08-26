import React from "react";

const ImagePanel = () => {
    return (
        <>
            <div className="right_border">
                <div className="border border-neutral-800 rounded-full overflow-hidden">
                    <img
                        src="/Rahul.png"
                        alt="RahulB Picture"
                        className="w-[120px] h-[120px] sm:w-[150px] sm:h-[150px] md:w-[155px] md:h-[155px] lg:w-[160px] lg:h-[160px] object-cover block p-1"
                    />
                </div>
            </div>
        </>
    );
};

export default ImagePanel;
