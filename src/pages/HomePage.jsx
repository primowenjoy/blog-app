import { usePosts } from '../hooks/usePosts';
import BlogCard from '../components/BlogCard';
import CategoryFilter from '../components/CategoryFilter';

function HomePage() {
    const {
        isLoading, 
        error,
        activeCategory, 
        setActiveCategory,
        keyword, 
        setKeyword,
        categories,
        filteredArticles,
        refetch
    } = usePosts()
    

    return (
        <div>
            <h2 className='section-title'>最新文章</h2>

            <div className='search-bar'>
                <input
                    type='text'
                    value={keyword}
                    onChange={e => setKeyword(e.target.value)}
                    placeholder='搜索文章标题或摘要'
                    className='search-input'
                />
                {keyword && (
                    <span className='clear-btn' onClick={() => setKeyword('')}>x</span>
                )}
            </div>

            {/* 加载中 */}
            {isLoading && <p className='status-msg'>加载中，请稍候...</p>}

            {/* 加载出错 */}
            {error && (
                <div className='status-msg error'>
                    <p>加载失败：{error}</p>
                    <button onClick={refetch}>重试</button>
                </div>
            )}

            {/* 数据加载完成 */}
            {!isLoading && !error && (
                <>
                    <CategoryFilter
                        categories={categories}
                        activeCategory={activeCategory}
                        onCategoryChange={setActiveCategory}
                    />

                    <p className='result-info'>共 {filteredArticles.length} 篇</p>

                    {filteredArticles.length === 0 ? (
                        <p className='empty-title'>该分类下暂无文章</p>
                    ) : (
                        <div className='article-grid'>
                            {filteredArticles.map(article => (
                                <div key={article.id} className='article-card'>
                                    <img src={article.cover} alt={article.title} className='card-cover'></img>
                                    <BlogCard
                                        key={article.id}
                                        {...article}
                                    />
                                </div>
                            ))}
                        </div>
                    )}
                </>
            )}


        </div>
    )
}

export default HomePage;
