import { useState } from 'react';

export default function Dashboard() {
  const [objekt, setObjekt] = useState("Alle Objekte");
  const [status, setStatus] = useState("Jeder Status");
  const meldungenInitial = [
    { id: 4, objekt: "Haus A", beschreibung: "Rohrbruch", status: "Freigegeben", verantwortung: "Handwerker" },
    { id: 3, objekt: "Musterstraße 5", beschreibung: "Heizung defekt", status: "In Bearbeitung", verantwortung: "Hausmeister" },
    { id: 2, objekt: "Haus A", beschreibung: "Türschloss klemmt", status: "Erledigt", verantwortung: "Hausmeister" },
    { id: 1, objekt: "Musterstraße 5", beschreibung: "Wasserleck im Keller", status: "Eingegangen", verantwortung: "Hausmeister" },
  ];

  const filteredMeldungen = meldungenInitial.filter(m =>
    (objekt === "Alle Objekte" || m.objekt === objekt) &&
    (status === "Jeder Status" || m.status === status)
  );

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <header className="bg-blue-900 text-white px-4 py-3 rounded-lg flex items-center">
        <img src="/logo.png" alt="Logo" className="h-10 mr-4" />
        <h1 className="text-xl font-bold">Dein-Hausmeister-Service</h1>
      </header>

      <div className="flex mt-6 gap-4">
        <aside className="w-48">
          <nav className="flex flex-col gap-2">
            <button className="bg-blue-600 text-white px-4 py-2 rounded">Meldungen</button>
            <button className="bg-gray-200 px-4 py-2 rounded">Verlauf</button>
          </nav>
        </aside>

        <main className="flex-1">
          <div className="bg-white shadow rounded p-4">
            <div className="flex gap-2 mb-4">

<div className="mb-4 w-full">
  <label className="block font-semibold mb-1">👤 Name des Melders</label>
  <input
    type="text"
    placeholder="Max Mustermann"
    className="border p-2 rounded w-full"
  />
</div>

              <select value={objekt} onChange={e => setObjekt(e.target.value)} className="border p-2 rounded">
                <option>Alle Objekte</option>
                <option>Haus A</option>
                <option>Musterstraße 5</option>
              </select>
              <select value={status} onChange={e => setStatus(e.target.value)} className="border p-2 rounded">
                <option>Jeder Status</option>
                <option>Eingegangen</option>
                <option>In Bearbeitung</option>
                <option>Freigegeben</option>
                <option>Erledigt</option>
              </select>
              <button className="bg-blue-600 text-white px-4 py-2 rounded">Filtern</button>
            </div>

            
<table className="w-full text-left border border-collapse">
              <thead className="bg-gray-200">
                <tr>
                  <th className="border p-2">#</th>
                  <th className="border p-2">Objekt</th>
                  <th className="border p-2">Beschreibung</th>
                  <th className="border p-2">Status</th>
                  <th className="border p-2">Verantwortung</th>
                </tr>
              </thead>
              <tbody>
                {filteredMeldungen.map(m => (
                  <tr key={m.id}>
                    <td className="border p-2">{m.id}</td>
                    <td className="border p-2">{m.objekt}</td>
                    <td className="border p-2">{m.beschreibung}</td>
                    <td className="border p-2">{m.status}</td>
                    <td className="border p-2">{m.verantwortung}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
}
