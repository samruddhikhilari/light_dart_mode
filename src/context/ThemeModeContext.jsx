import { createContext, useContext } from "react";

export const ThemeContext = createContext();

export const ThemeContextProvider = ({childern})=>{

   let Mode = "Light";
   const LightMode = ()=> {};
   const DarkMode = ()=> {};

    return (
        <ThemeContext.Provider value={{Mode , LightMode, DarkMode}}>
            {childern}
        </ThemeContext.Provider>
    );
}

 const useTheme = () =>{
    return useContext(ThemeContext);
}

export default useTheme;