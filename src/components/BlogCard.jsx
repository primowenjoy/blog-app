import { Link } from "react-router-dom";
import { useFavorites } from '../context/FavoriteContext'


function BlogCard({ id, title, summary, date, category }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  function handleFavorite(e) {
    e.preventDefault()
    toggleFavorite(id)
  }

  return (
    <Link to={`/post/${id}`} className="card-link">
      <div className='card-content'>
        <span className="card-category">{category}</span>
        <h3 className='card-title'>{title}</h3>
        <p className='card-summary'>{summary}</p>
        <span className='card-date'>{date}</span>
        <button className="fav-btn" onClick={handleFavorite}>
          {isFavorite(id) ? '&#x2665;' : '♡'}
        </button>
      </div>
    </Link>
  );
}

export default BlogCard;