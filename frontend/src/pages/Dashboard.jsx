import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import api from '../api';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
    const [articles, setArticles] = useState([]);
    const { user } = useAuth();
    const { register, handleSubmit, reset } = useForm();
    const [editingId, setEditingId] = useState(null);

    const fetchArticles = async () => {
        try {
            if (user) {
                const res = await api.get('/articles/my-articles');
                setArticles(res.data);
            }
        } catch (error) {
            console.error("Failed to fetch articles", error);
        }
    };

    useEffect(() => {
        fetchArticles();
    }, [user]);

    const onSubmit = async (data) => {
        try {
            if (editingId) {
                await api.put(`/articles/${editingId}`, data);
            } else {
                await api.post('/articles', data);
            }
            reset();
            setEditingId(null);
            fetchArticles();
        } catch (error) {
            console.error("Failed to save article", error);
        }
    };

    const onEdit = (article) => {
        setEditingId(article.id);
        reset({
            title: article.title,
            content: article.content,
            tags: article.tags,
            status: article.status
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const onDelete = async (id) => {
        if (window.confirm("Are you sure?")) {
            await api.delete(`/articles/${id}`);
            fetchArticles();
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

            <div className="bg-white p-6 rounded shadow-sm border mb-8">
                <h3 className="text-lg font-bold mb-4">{editingId ? 'Edit Article' : 'Create Article'}</h3>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label className="block text-sm font-bold mb-1">Title</label>
                        <input {...register("title", { required: true })} className="border p-2 w-full rounded" />
                    </div>
                    <div>
                        <label className="block text-sm font-bold mb-1">Content</label>
                        <textarea {...register("content", { required: true })} rows={5} className="border p-2 w-full rounded" />
                    </div>
                    <div className="flex gap-4">
                        <div className="flex-1">
                            <label className="block text-sm font-bold mb-1">Tags</label>
                            <input {...register("tags")} className="border p-2 w-full rounded" />
                        </div>
                        <div className="w-32">
                            <label className="block text-sm font-bold mb-1">Status</label>
                            <select {...register("status")} className="border p-2 w-full rounded">
                                <option value="draft">Draft</option>
                                <option value="published">Published</option>
                            </select>
                        </div>
                    </div>
                    <div className="flex justify-end gap-2">
                        {editingId && <button type="button" onClick={() => { setEditingId(null); reset(); }} className="border px-4 py-2 rounded">Cancel</button>}
                        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">{editingId ? 'Update' : 'Create'}</button>
                    </div>
                </form>
            </div>

            <div className="space-y-4">
                <h3 className="text-lg font-bold">Your Articles</h3>
                {articles.map((article) => (
                    <div key={article.id} className="border p-4 rounded bg-white flex justify-between items-start">
                        <div>
                            <h4 className="font-bold">{article.title}</h4>
                            <span className={`text-xs px-2 py-1 rounded ${article.status === 'published' ? 'bg-green-100' : 'bg-gray-100'}`}>
                                {article.status}
                            </span>
                        </div>
                        <div className="flex gap-2 text-sm">
                            <button onClick={() => onEdit(article)} className="text-blue-600 hover:underline">Edit</button>
                            <button onClick={() => onDelete(article.id)} className="text-red-600 hover:underline">Delete</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Dashboard;
