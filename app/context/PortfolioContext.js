"use client";
import { createContext, useContext, useState, useEffect } from "react";
import { SAMPLE_PROJECTS } from "../data/projects";

const PortfolioContext = createContext(null);

const DEFAULT_PROFILE = {
  name: "Wongsathorn Phumthong (Field)",
  bio: "นักพัฒนาซอฟต์แวร์ที่เข้าใจปัญหาของธุรกิจ ออกแบบแนวทางแก้ไข และพัฒนาเป็นเว็บเพื่อแก้ไข",
  bioEn:
    "A software developer who understands business problems, designs solutions, and builds websites that solve them.",
  email: "wongsathorn.phu@gmail.com",
  avatar: null,
};

function save(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch {
    return false; // storage full or unavailable
  }
}

export function PortfolioProvider({ children }) {
  const [projects, setProjects] = useState(SAMPLE_PROJECTS);
  const [profile, setProfileState] = useState(DEFAULT_PROFILE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    // Only the Manage and Profile pages write here, and they exist only in
    // development. Old saved data must not replace what is deployed.
    if (process.env.NODE_ENV === "production") return;
    /* eslint-disable react-hooks/set-state-in-effect -- the server cannot read localStorage, so it loads after hydration */
    try {
      const storedProjects = localStorage.getItem("pf_projects");
      const storedProfile = localStorage.getItem("pf_profile");
      if (storedProjects) setProjects(JSON.parse(storedProjects));
      if (storedProfile)
        setProfileState((prev) => ({ ...prev, ...JSON.parse(storedProfile) }));
    } catch {
      // localStorage unavailable (private browsing, etc.)
    }
    setHydrated(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  // Each change below returns false, and changes nothing, when it cannot be saved.
  const persistProjects = (data) => {
    if (!save("pf_projects", data)) return false;
    setProjects(data);
    return true;
  };

  const addProject = (project) =>
    persistProjects([...projects, { ...project, id: Date.now() }]);

  const updateProject = (id, updates) =>
    persistProjects(
      projects.map((p) => (p.id === id ? { ...p, ...updates } : p)),
    );

  const deleteProject = (id) =>
    persistProjects(projects.filter((p) => p.id !== id));

  const updateProfile = (data) => {
    const updated = { ...profile, ...data };
    if (!save("pf_profile", updated)) return false;
    setProfileState(updated);
    return true;
  };

  return (
    <PortfolioContext.Provider
      value={{
        projects,
        addProject,
        updateProject,
        deleteProject,
        profile,
        updateProfile,
        hydrated,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context)
    throw new Error("usePortfolio must be used within PortfolioProvider");
  return context;
};
