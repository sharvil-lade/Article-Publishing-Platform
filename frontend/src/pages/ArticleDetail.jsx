import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api';
import { format } from 'date-fns';

const ArticleDetail = () => {
    const { id } = useParams();
    const [article, setArticle] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get(`/articles/${id}`)
            .then(res => setArticle(res.data))
            .catch(err => console.error(err))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <div className="p-4">Loading...</div>;
    if (!article) return <div className="p-4">Article not found</div>;

    return (
        <div className="max-w-3xl mx-auto py-8 bg-white p-8 border rounded shadow-sm">
            <Link to="/" className="text-blue-600 hover:underline mb-4 inline-block">&larr; Back to Home</Link>

            <h1 className="text-4xl font-bold mb-2">{article.title}</h1>
            <p className="text-gray-500 text-sm mb-8">
                By {article.author?.username || 'Unknown'} | {format(new Date(article.created_at), 'MMMM d, yyyy')} | Tags: {article.tags || 'General'}
            </p>

            <div className="prose max-w-none text-gray-800 leading-relaxed whitespace-pre-wrap">
                {article.content}
            </div>
        </div>
    );
};

export default ArticleDetail;
