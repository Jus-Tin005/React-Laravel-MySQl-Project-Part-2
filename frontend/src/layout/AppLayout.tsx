import { Outlet } from "react-router-dom";
import { SidebarProvider, useSidebar } from "../context/SidebarContext";

import AppHeader from "./AppHeader";
import Backdrop from "./Backdrop";
import AppSidebar from "./AppSidebar"; 

const LayoutContent: React.FC = () => {
  const { isExpanded, isHovered, isMobileOpen } = useSidebar();


  return (
    <div className="min-h-screen xl:flex">


        {/* Begin:Sidebar  */}
        <div>
          <AppSidebar />
          <Backdrop />
        </div>
        {/* End:Header  */}



        {/* Begin:Mobile Toggle Menu  */}
        <div
          className={`flex-1 transition-all duration-300 ease-in-out ${
            isExpanded || isHovered ? "lg:ml-[290px]" : "lg:ml-[90px]"
          } ${isMobileOpen ? "ml-0" : ""}`}
        >

        {/* Begin:Header  */}
        <AppHeader />
        {/* End:Header  */}

        {/* Begin:Main Content  */}
        <div className="p-4 mx-auto max-w-(--breakpoint-2xl) md:p-6">
          <Outlet />
        </div>
        {/* End:Main Content  */}

      </div>
      {/* End:Mobile Toggle Menu  */}


    </div>
  );
};

const AppLayout: React.FC = () => {
  return (
    <SidebarProvider>
      <LayoutContent />
    </SidebarProvider>
  );
};

export default AppLayout;
