
import { useRouter } from 'next/router'
import { useState } from 'react'

export default function Melden() {
  const router = useRouter();
  const { objekt } = router.query;
  const [name, setName] = useState("");

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">
        <h1 className="text-2xl font-bold mb-4">Störung melden</h1>
        <p className="mb-4">📍 Objekt: <strong>{objekt || 'Nicht angegeben'}</strong></p>
        <div className="mb-4">
          <label className="block mb-1 font-semibold">👤 Name des Melders</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Max Mustermann"
            className="w-full border p-2 rounded"
          />
        </div>
        <div className="mb-4">
          <label className="block mb-1 font-semibold">🛠 Beschreibung der Störung</label>
          <textarea
            placeholder="Was ist kaputt?"
            className="w-full border p-2 rounded h-28"
          />
        </div>
        <div className="mb-4">
          <label className="block mb-1 font-semibold">📷 Foto hochladen (optional)</label>
          <input type="file" accept="image/*" className="w-full" />
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded">Senden</button>
      </div>
    </div>
  )
}
