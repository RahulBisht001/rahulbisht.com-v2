import Content from "../components/Content";

export default function Home() {
    return (
        <>
            <div className="relative min-h-screen">
                {/* Background pattern overlay */}
                {/* Top border line */}
                <div className="absolute top-[2%] left-0 w-full h-[2px] bg-[#1c1c1f]" />

                {/*Left gutter */}
                <div className="absolute inset-y-0 left-0 w-[5%] sm:w-[15%] md:w-[20%] border-r-2 border-[#1c1c1f]"></div>

                {/*Right gutter */}
                <div className="absolute inset-y-0 right-0 w-[5%] sm:w-[15%] md:w-[20%] border-l-2 border-[#1c1c1f]"></div>

                {/* 🔹 Central content */}
                <div className="mx-auto w-[90%] sm:w-[70%] md:w-[60%]">
                    <Content />
                </div>
            </div>
        </>
    );
}
