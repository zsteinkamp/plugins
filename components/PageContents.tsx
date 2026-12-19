import React, { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import Footer from "./Footer";
import SideNav from "./SideNav";

export default function PageContents({
  title,
  sidebar,
  children,
}: {
  title: string;
  sidebar: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex mx-auto max-w-[80rem]">
      <div className="max-w-5xl p-8">
        <h1 className="text-5xl text-highlight font-heading mb-4 ml-[-2rem] mt-[-2rem] p-8 mr-[-2rem] sm:mr-[-4rem]">
          <Link href="/" className="flex gap-4">
            <Image
              width="60"
              height="60"
              src="/favicon-trans.svg"
              alt="live.dial"
              className="mt-[-0.5rem]"
            />
            {title}
          </Link>
        </h1>
        <div className="sm:mx-8">
          {children}
          <Footer />
        </div>
      </div>
      <SideNav>{sidebar}</SideNav>
    </div>
  );
}
