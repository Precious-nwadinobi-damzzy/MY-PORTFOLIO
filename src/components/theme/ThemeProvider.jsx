import {
  React,
  useState,
  useEffect,
  useContext,
  createContext,

} from "react";

const myThemeContext = createContext();
export default function ThemeProvider({ children }) {
  const myCurrentTheme = localStorage.getItem("myTheme");
  const [myTheme, setMyTheme] = useState(myCurrentTheme||"light");

  const toggleTheme = () => {
    setMyTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  useEffect(() => {
    if (myTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("myTheme", myTheme);
  }, [myTheme]);

  return (
    <myThemeContext.Provider value={{ myTheme, toggleTheme }}>
      <>
        <div
          className={`torch-reflection ${myTheme === "dark" ? "is-visible" : ""}`}
          aria-hidden="true"
        >
          <div className="torch-reflection__beam" />
          <div className="torch-reflection__source" />
        </div>
        {children}
      </>
    </myThemeContext.Provider>
  );
}

export function useMyTheme(){
    return useContext(myThemeContext)
}
