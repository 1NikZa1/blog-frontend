import {createContext, useEffect, useState} from "react";
import themeService from "./services/themeService.js";
import Routing from "./pages/Routing.jsx";
import userService from "./services/userService.js";
import postService from "./services/postService.js";

const AppContext = createContext({
    user: {},
    setUser: () => {},
    theme: 'light',
    setTheme: () => {},
    favorites: [],
    setFavorites: () => {},
});

function App() {

    const [user, setUser] = useState(null);
    const [theme, setTheme] = useState();
    const [favorites, setFavorites] = useState([]);

    const userContextObj = {
        user: user,
        setUser,
        theme: theme,
        setTheme,
        favorites: favorites,
        setFavorites,
    };

    useEffect(() => {
        async function fetchUser() {
            const loggedInUser = (await userService.getCurrentUser(true)).user;
            if(loggedInUser){
                setUser(loggedInUser);
            }
        }

        async function fetchFavorites() {
            const posts = (await postService.getFavoritePosts(true)).data;
            if (posts) {
                setFavorites(posts);
            }
        }

        fetchUser().then(() => fetchFavorites());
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
