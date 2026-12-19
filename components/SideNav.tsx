import React, { ReactNode } from "react";

// The site's right-hand nav column: sticky on desktop, a hamburger-toggled
// full-screen overlay on mobile (see .nav-outer in globals.css).
export default function SideNav({ children }: { children: ReactNode }) {
  return (
    <div className="nav-outer sm:bg-tilebg sm:shadow-2xl sm:min-w-[16rem] sm:p-8 sm:sticky sm:top-0 sm:self-start sm:max-h-screen sm:overflow-y-auto">
      <label
        htmlFor="nav-toggle"
        className="sm:hidden fixed top-0 right-0 z-50 p-4 cursor-pointer text-highlight2 font-heading text-4xl"
      >
        &#9776;
      </label>
      <input type="checkbox" id="nav-toggle" className="hidden" />
      <div className="nav-content sm:block">
        <div className="fixed inset-0 z-40 bg-tilebg p-8 pt-14 overflow-y-auto sm:static sm:inset-auto sm:z-auto sm:p-0 sm:pt-0 sm:max-w-48">
          {children}
        </div>
      </div>
    </div>
  );
}
