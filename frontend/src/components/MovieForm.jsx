import React, {useEffect, useState} from 'react';
export default function MovieForm({onCreate, editing, onUpdate, onCancel}){
  const [title, setTitle] = useState('');
  const [director, setDirector] = useState('');
  const [year, setYear] = useState('');
  useEffect(()=> {
    if(editing){
      setTitle(editing.title||'');
      setDirector(editing.director||'');
      setYear(editing.year||'');
    } else { setTitle(''); setDirector(''); setYear(''); }
  }, [editing]);
  const submit = (e)=>{
    e.preventDefault();
    const data = { title, director, year: year? Number(year): null };
    if(editing) onUpdate(editing.id, data); else onCreate(data);
  };
  return (
    <form onSubmit={submit} className="bg-white p-4 rounded shadow mb-4">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <input className="p-2 border rounded" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} required />
        <input className="p-2 border rounded" placeholder="Director" value={director} onChange={e=>setDirector(e.target.value)} />
        <input className="p-2 border rounded" placeholder="Year" value={year} onChange={e=>setYear(e.target.value)} />
      </div>
      <div className="mt-3">
        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded mr-2">{editing? 'Update' : 'Add'}</button>
        {editing && <button onClick={(e)=>{e.preventDefault(); onCancel();}} className="px-4 py-2 border rounded">Cancel</button>}
      </div>
    </form>
  )
}
