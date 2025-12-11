import React from 'react';
export default function MovieList({movies, onEdit, onDelete}){
  return (
    <div className="bg-white p-4 rounded shadow">
      <table className="w-full table-auto">
        <thead>
          <tr className="text-left">
            <th className="p-2">Title</th><th className="p-2">Director</th><th className="p-2">Year</th><th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {movies.map(m=>(
            <tr key={m.id} className="border-t">
              <td className="p-2">{m.title}</td>
              <td className="p-2">{m.director}</td>
              <td className="p-2">{m.year}</td>
              <td className="p-2">
                <button onClick={()=>onEdit(m)} className="mr-2 px-3 py-1 border rounded">Edit</button>
                <button onClick={()=>onDelete(m.id)} className="px-3 py-1 border rounded">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
