import { createContext, useContext, useState, useEffect } from "react";

type SidebarContextType = {
  isExpanded: boolean;
  isMobileOpen: boolean;
  isHovered: boolean;
  activeItem: string | null;
  openSubmenu: string | null;

  isCartbarOpen: boolean;
  isSearchOpen: boolean; // Add this to the type

  toggleSidebar: () => void;
  toggleMobileSidebar: () => void;
  setIsHovered: (isHovered: boolean) => void;
  setActiveItem: (item: string | null) => void;
  toggleSubmenu: (item: string) => void;

  openCartbar: () => void;
  closeCartbar: () => void;
  toggleCartbar: () => void;
  toggleSearch: () => void;
  closeSearch: () => void;
};

const SidebarContext = createContext<SidebarContextType | undefined>(undefined);

export const useSidebar = () => {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider");
  }
  return context;
};

export const SidebarProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [activeItem, setActiveItem] = useState<string | null>(null);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  const [isCartbarOpen, setIsCartbarOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false); // Search state

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1440;
      setIsMobile(mobile);

      if (mobile) {
        setIsExpanded(false);
      } else {
        setIsMobileOpen(false);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const toggleSidebar = () => {
    setIsExpanded((prev) => !prev);
  };

  const toggleMobileSidebar = () => {
    setIsMobileOpen((prev) => !prev);
  };

  const toggleSubmenu = (item: string) => {
    setOpenSubmenu((prev) => (prev === item ? null : item));
  };

  // Cartbar controls
  const openCartbar = () => setIsCartbarOpen(true);
  const closeCartbar = () => setIsCartbarOpen(false);
  const toggleCartbar = () => setIsCartbarOpen((prev) => !prev);

  // Search controls
  const toggleSearch = () => setIsSearchOpen(!isSearchOpen);
  const closeSearch = () => setIsSearchOpen(false);

  return (
    <SidebarContext.Provider
      value={{
        isExpanded: isMobile ? false : isExpanded,
        isMobileOpen,
        isHovered,
        activeItem,
        openSubmenu,
        isCartbarOpen,
        isSearchOpen, // ✅ Add this missing property
        toggleSidebar,
        toggleMobileSidebar,
        setIsHovered,
        setActiveItem,
        toggleSubmenu,
        openCartbar,
        closeCartbar,
        toggleCartbar,
        toggleSearch,
        closeSearch,
      }}
    >
      {children}
    </SidebarContext.Provider>
  );
};