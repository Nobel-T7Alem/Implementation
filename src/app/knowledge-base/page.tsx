"use client";

import { useState } from 'react';
import Badge from '@/components/ui/Badge';
import { kbEntries as initialEntries } from '@/data/mockData';
import type { KBEntry } from '@/types';

const categoryColors: Record<string, 'success' | 'warning' | 'info' | 'danger' | 'neutral'> = {
  Crop: 'success', Livestock: 'info', Market: 'warning',
};

export default function KnowledgeBase() {
  const [entries, setEntries] = useState<KBEntry[]>(initialEntries);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [content, setContent] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleSave = () => {
    if (!title || !category || !content) return;
    if (editingId) {
      setEntries(entries.map(e => e.id === editingId ? { ...e, title, category, content } : e));
      setEditingId(null);
    } else {
      const newEntry: KBEntry = { id: `KB${String(entries.length + 1).padStart(3, '0')}`, title, category, content };
      setEntries([newEntry, ...entries]);
    }
    setTitle(''); setCategory(''); setContent('');
  };

  const handleEdit = (entry: KBEntry) => {
    setTitle(entry.title); setCategory(entry.category); setContent(entry.content);
    setEditingId(entry.id);
  };

  const handleDelete = (id: string) => {
    setEntries(entries.filter(e => e.id !== id));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      
      {/* Editor Form */}
      <div className="lg:col-span-4">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 mt-8 sticky top-8">
          <h3 className="text-base font-medium text-slate-800 mb-6">
            {editingId ? 'Edit Entry' : 'Create Entry'}
          </h3>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="kb-title" className="text-sm font-medium text-slate-700">Title</label>
              <input id="kb-title" type="text" value={title} onChange={e => setTitle(e.target.value)}
                className="w-full h-10 px-3 rounded-md border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500" />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="kb-category" className="text-sm font-medium text-slate-700">Category</label>
              <select id="kb-category" value={category} onChange={e => setCategory(e.target.value)}
                className="w-full h-10 px-3 rounded-md border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white">
                <option value="" disabled>Select category...</option>
                <option value="Crop">Crop Management</option>
                <option value="Livestock">Livestock Care</option>
                <option value="Market">Market Analysis</option>
                <option value="General">General Advice</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label htmlFor="kb-content" className="text-sm font-medium text-slate-700">Content</label>
              <textarea id="kb-content" rows={5} value={content} onChange={e => setContent(e.target.value)}
                className="w-full p-3 rounded-md border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 resize-none" />
            </div>
            
            <div className="pt-2 flex flex-col gap-2">
              <button onClick={handleSave}
                className="w-full h-10 bg-slate-900 text-white text-sm font-medium rounded-md hover:bg-slate-800 transition-colors">
                {editingId ? 'Update Entry' : 'Save Entry'}
              </button>
              {editingId && (
                <button onClick={() => { setEditingId(null); setTitle(''); setCategory(''); setContent(''); }}
                  className="w-full h-10 bg-white border border-slate-300 text-slate-700 text-sm font-medium rounded-md hover:bg-slate-50 transition-colors">
                  Cancel
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Existing Entries */}
      <div className="lg:col-span-8">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mt-8">
          <div className="px-10 py-8 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-base font-medium text-slate-800">Database Entries</h3>
            <Badge label={`${entries.length} Total`} variant="neutral" />
          </div>
          
          <div className="divide-y divide-slate-100">
            {entries.map(entry => (
              <div key={entry.id} className="p-10 hover:bg-slate-50 transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-medium text-slate-900 mb-2">{entry.title}</h4>
                    <Badge label={entry.category} variant={categoryColors[entry.category] || 'neutral'} />
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <button onClick={() => handleEdit(entry)} className="text-sm font-medium text-blue-600 hover:text-blue-700">
                      Edit
                    </button>
                    <button onClick={() => handleDelete(entry.id)} className="text-sm font-medium text-red-600 hover:text-red-700">
                      Delete
                    </button>
                  </div>
                </div>
                <p className="text-sm text-slate-600 mt-4 leading-relaxed">
                  {entry.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
