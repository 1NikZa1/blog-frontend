import {useContext} from 'react';
import Post from "../components/post/Post.jsx";
import './styles/Favorites.css';
import {AppContext} from "../App.jsx";


const Favorites = () => {
    const {favorites} = useContext(AppContext);

    return (
        <section className="favorites-page">
            <div className="favorites-title">
                {favorites?.length > 0
                    ? 'Your favorite posts.'
                    : "You don't have favorite posts yet."}
            </div>

            {favorites.length > 0 && (
                <ul className="post-list">
                    {favorites.map((post) => (
                        <li key={post.id}>
                            <Post post={post}/>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}

export default Favorites;
