import { useState } from "react";

export default function DeviceFilter({ devices }) {
  const [search, setSearch] = useState("");

  const filtered = devices.filter(device =>
    device.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <input
        type="text"
        placeholder="Search Device..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filtered.map(device => (
        <div key={device.id} className="card">
          <h3>{device.name}</h3>
          <p>{device.status}</p>
        </div>
      ))}
    </>
  );
}