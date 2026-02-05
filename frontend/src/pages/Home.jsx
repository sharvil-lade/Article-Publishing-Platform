import React, { useEffect, useState } from 'react';
import api from '../api';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';

/**
 * Home Component
 * 
 * Simple article list.
 */
const Home = () => {
    const [articles, setArticles] = useState([]);
    const [search, setSearch] = useState('');

    useEffect(() => {
        fetchArticles();
    }, []);

    const fetchArticles = async (query = '') => {
        try {
            const res = await api.get(`/articles?search=${query}`);
            setArticles(res.data);
        } catch (err) {
            console.error("Error fetching articles:", err);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchArticles(search);
    };

    return (
        <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">Articles</h1>

            <form onSubmit={handleSearch} className="mb-8 flex gap-2">
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search..."
                    className="border p-2 rounded w-full"
                />
                <button type="submit" className="bg-black text-white px-4 py-2 rounded">Search</button>
            </form>

            <div className="space-y-6">
                {articles.map((article) => (
                    <div key={article.id} className="border p-4 rounded shadow-sm bg-white">
                        <Link to={`/article/${article.id}`} className="block">
                            <h2 className="text-xl font-bold text-blue-600 hover:underline">{article.title}</h2>
                        </Link>
                        <p className="text-sm text-gray-500 mb-2">
                            By {article.author?.username || 'Unknown'} | {format(new Date(article.created_at), 'yyyy-MM-dd')}
                        </p>
                        <p className="text-gray-700">{article.content.substring(0, 150)}...</p>
                    </div>
                ))}
                {articles.length === 0 && <p>No articles found.</p>}
            </div>
        </div>
    );
};

export default Home;
