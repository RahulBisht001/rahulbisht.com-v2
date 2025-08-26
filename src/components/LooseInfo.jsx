const LooseInfo = () => {
    return (
        <>
            <div className="h-full w-full relative">
                {/* <div
                    className="
                    absolute left-0 top-0 right-0 bottom-0 
                    bg-[repeating-linear-gradient(315deg,var(--pattern-foreground)_0,var(--pattern-foreground)_1px,transparent_0,transparent_50%)] bg-size-[6px_6px] sm:bg-size-[8px_8px] md:bg-size-[10px_10px] [--pattern-foreground:#1c1c1f]/80 pointer-events-none z-0"
                /> */}

                <div className="absolute left-0 right-0 h-full bg-[radial-gradient(var(--pattern-foreground)_1px,transparent_1px)] bg-size-[10px_10px] [--pattern-foreground:#1c1c1f]" />

                <div className="absolute bottom-0 left-0 right-0 z-10 pl-2 bg-transparent">
                    <p className="text-xs sm:text-sm text-neutral-800">text-3xl bg-transparent</p>
                </div>
            </div>
        </>
    );
};

export default LooseInfo;
