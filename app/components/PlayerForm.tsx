"use client";

import { useState } from "react";

export default function PlayerForm() {
  const [name, setName] = useState("");
  const [playerInfo, setPlayerInfo] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`/api/player?name=${encodeURIComponent(name)}`);
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Player not found");
        setPlayerInfo(null);
      } else {
        setPlayerInfo(data);
      }
    } catch (err) {
      setError("Failed to fetch player info");
      setPlayerInfo(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md">
      <form onSubmit={handleSubmit} className="flex flex-col gap-2 mb-6">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="LeBron James"
          className="p-2 border rounded text-zinc-700 placeholder-zinc-400"
          required
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {error && <p className="text-red-500">{error}</p>}

      {playerInfo && (
        <div className="bg-white text-zinc-500 p-6 rounded shadow">
          <h2 className="text-xl font-bold mb-2">
            {playerInfo.first_name} {playerInfo.last_name}
          </h2>
          <p>Team: {playerInfo.team.full_name}</p>
          <p>Position: {playerInfo.position}</p>
          <p>Height: {playerInfo.height}</p>
          <p>Weight: {playerInfo.weight} lbs</p>
          <p>Jersey #: {playerInfo.jersey_number}</p>
          <p>College: {playerInfo.college}</p>
        </div>
      )}
    </div>
  );
}
