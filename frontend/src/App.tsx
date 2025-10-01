import { useState, useEffect } from 'react';

type Idea = {
  id: number;
  title: string;
  votesCount: number;
  voted?: boolean;
};

function App() {
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [loadingId, setLoadingId] = useState<number | null>(null);

  useEffect(() => {
    fetch('/api/ideas')
      .then((r) => r.json())
      .then(setIdeas)
      .catch(() => alert('Ошибка загрузки идей'));
  }, []);

  const vote = async (id: number) => {
    setLoadingId(id);
    const res = await fetch(`/api/ideas/${id}/vote`, { method: 'POST' });
    if (res.ok) {
      setIdeas((prev) =>
        prev.map((i) =>
          i.id === id ? { ...i, votesCount: i.votesCount + 1, voted: true } : i
        )
      );
    } else {
      const body = await res.json().catch(() => null);
      alert(body?.error || 'Ошибка голосования');
    }
    setLoadingId(null);
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Идеи для продукта</h1>
      <ul>
        {ideas.map((i) => (
          <li key={i.id} className="flex items-center justify-between p-2 border-b">
            <span>
              {i.title} — <span className="font-semibold">{i.votesCount}</span>
            </span>
            <button
              disabled={i.voted || loadingId === i.id}
              onClick={() => vote(i.id)}
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded disabled:bg-gray-400"
            >
              {i.voted ? 'Проголосовано' : 'Проголосовать'}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
