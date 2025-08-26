import Link from "next/link";
import {FaGithub} from "react-icons/fa";
import {MdOutlineWbSunny} from "react-icons/md";

const Navbar = () => {
    return (
        <>
            <div className="flex justify-between mb-1 px-2">
                <div className="border-2 border-[#1c1c1f] rounded-full p-1">
                    <img
                        src="https://images.scalebranding.com/letter-rb-monogram-logo-e234799a-0e7a-4a68-b117-abc035ed485f.jpg"
                        alt="Logo"
                        className="h-8 w-8 rounded-full"
                    />
                </div>

                <div className="flex gap-5 items-center border-2 border-[#1c1c1f] rounded-full px-3">
                    <div>
                        <Link href={"/blogs"}>my blogs</Link>
                    </div>

                    <div className="flex gap-1">
                        <div className="w-8 h-8 rounded-full flex justify-center items-center  ">
                            <Link href="https://github.com/RahulBisht001">
                                <FaGithub size={20} />
                            </Link>
                        </div>

                        <div className="w-8 h-8 rounded-full flex justify-center items-center  ">
                            <Link href="https://github.com/RahulBisht001">
                                <MdOutlineWbSunny size={20} />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Navbar;
