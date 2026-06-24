import { createContext, useContext, useReducer, useEffect } from "react";

const FavoriteContext = createContext(null);

function favoriteReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE':
      if (state.includes(action.id)) {
        return state.filter(id => id !== action.id);
      } else {
        return [...state, action.id];
      }
    case 'CLEAR':
      return [];
    default:
      return state;
  }
}

export function FavoriteProvider({ children }) {
  const [favoriteIds, dispatch] = useReducer(favoriteReducer, [], () => {
    const saved = localStorage.getItem('blog-favorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('blog-favorites', JSON.stringify(favoriteIds))
  }, [favoriteIds]);

  function toggleFavorite(id) {
    dispatch({ type: 'TOGGLE', id });
  }

  function isFavorite(id) {
    return favoriteIds.includes(id);
  }

  const value = {
    favoriteIds,
    favoriteCount: favoriteIds.length,
    toggleFavorite,
    isFavorite
  };

  return (
    <FavoriteContext.Provider value={value}>
      {children}
    </FavoriteContext.Provider>
  );
}


export function useFavorites() {
  const context = useContext(FavoriteContext);
  if (!context) {
    throw new Error('useFavorites 必须在 FavoriteProvider 内部使用');
  }
  return context;
}

