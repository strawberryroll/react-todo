import { useState } from "react";
import { LightModeContext } from "./LightModeContext";

export default function LightModeProvider({ children }) {
    const [lightMode, setLightMode] = useState(false);
    const toggleLightMode = () => {
        setLightMode((mode) => !mode);
    };
    return (
        <LightModeContext.Provider value={{ lightMode, toggleLightMode }}>
            {children}
        </LightModeContext.Provider>
    );
}
