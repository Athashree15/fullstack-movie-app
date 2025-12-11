import React, {useEffect, useState} from 'react';
import axios from 'axios';
import MovieForm from './components/MovieForm';
import MovieList from './components/MovieList';
const API = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';
export default function App(){
  const [movies, setMovies] = useState([]);
  const [editing, setEditing] = useState(null);
  const fetchMovies = async ()=> {
    const res = await axios.get(`${API}/movies`);
    setMovies(res.data);
  };
  useEffect(()=>{ fetchMovies(); }, []);
  const create = async (data)=>{ await axios.post(`${API}/movies`, data); fetchMovies(); };
  const update = async (id, data)=>{ await axios.put(`${API}/movies/${id}`, data); fetchMovies(); setEditing(null); };
  const remove = async (id)=>{ if(confirm('Delete?')){ await axios.delete(`${API}/movies/${id}`); fetchMovies(); } };
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">Movies CRUD</h1>
        <MovieForm onCreate={create} editing={editing} onUpdate={update} onCancel={()=>setEditing(null)} />
        <MovieList movies={movies} onEdit={(m)=>setEditing(m)} onDelete={remove} />
      </div>
    </div>
  )
}
