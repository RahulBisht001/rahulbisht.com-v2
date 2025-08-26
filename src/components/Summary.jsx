import React from "react";
import {BriefcaseIcon, BookOpenIcon, MapPinIcon, EnvelopeIcon} from "@heroicons/react/24/outline";
import Link from "next/link";

const Summary = () => {
    return (
        <>
            <div>
                <div className="p-2 border-[#1c1c1f] flex items-center gap-2">
                    <BriefcaseIcon className="w-6 h-6" />

                    <p className="text-sm">
                        Engineer at{" "}
                        <Link href="https://www.qvantel.com/" className="font-medium underline">
                            Qvantel Software Solutions
                        </Link>
                    </p>
                </div>

                <div className="p-2 border-[#1c1c1f] flex items-center gap-2">
                    <BookOpenIcon className="w-6 h-6" />

                    <p className="text-sm">B.Tech CSE from Graphic Era Hill University</p>
                </div>
                <div className="p-2 border-[#1c1c1f] flex items-center gap-2">
                    <MapPinIcon className="w-6 h-6" />

                    <p className="text-sm">Hyderabad, India</p>
                </div>

                <div className="p-2 border-[#1c1c1f] flex items-center gap-2">
                    <EnvelopeIcon className="w-6 h-6" />

                    <p className="text-sm">rahulbisht1012@gmail.com</p>
                </div>
            </div>
        </>
    );
};

export default Summary;
