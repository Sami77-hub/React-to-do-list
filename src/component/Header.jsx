import { useState, useEffect } from "react";
import logo from "../assets/react.svg";

export default function Header() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "gTwo";
  });

  useEffect(() => {
    document.documentElement.removeAttribute("class");
    document.documentElement.classList.add(theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <>
      <header>
        <div className="logo">
          <img src={logo} alt="" />
          <span>TaskApp</span>
        </div>
        <div className="themeSelector">
          {["light", "medium", "dark", "gOne", "gTwo", "gThree"].map((t) => (
            <span
              key={t}
              className={theme === t ? `${t} activeTheme` : t}
              onClick={() => setTheme(t)}
            ></span>
          ))}
        </div>
      </header>
    </>
  );
}