import './Navbar.css';
import { useDarkMode } from '../hooks/useDarkMode';
import { useFavorites } from '../context/FavoriteContext';

function NavBar() {
    const { isDark, toggleDark } = useDarkMode();
    const { favoriteCount } = useFavorites();

    return (
        <header className='navbar'>
            <a href='/' className='logo'>RUNOON Blog</a>
            <nav>
                <a href='/'>首页</a>
                <a href='#'>关于</a>
                <button className="theme-btn" onClick={toggleDark}>
                    {isDark ? '☀ 亮色' : '☾ 暗黑'}
                </button>
                {favoriteCount > 0 && (
                    <span className="fav-badge">收藏 {favoriteCount}</span>
                )}
            </nav>
        </header>
    );
}

export default NavBar;
