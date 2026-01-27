import {createContext, useEffect, useState} from "react";
import themeService from "./services/themeService.js";
import Routing from "./pages/Routing.jsx";
import userService from "./services/userService.js";

const AppContext = createContext();

function App() {

    const [user, setUser] = useState(null);
    const [theme, setTheme] = useState();
    const [favorites, setFavorites] = useState([]);

    const userContextObj = {
        user,
        setUser,

        theme,
        setTheme,

        favorites,
        setFavorites,
    };

    useEffect( () => {
        async function fetchUser() {
            const loggedInUser = (await userService.getCurrentUser()).user;
            if(loggedInUser){
                setUser(loggedInUser);
            }
        }

        fetchUser();
        setTheme(themeService.getTheme())
    }, []);

    useEffect(() => {
        themeService.applyTheme(theme);
    }, [theme]);

    return (
        <AppContext.Provider value={userContextObj}>
            <Routing user={user}/>
        </AppContext.Provider>
    );
}

export default App;
export {AppContext};
