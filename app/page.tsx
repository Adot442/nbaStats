import PlayerForm from "./components/PlayerForm";

export default function Home() {
  return (
    <main className="min-h-screen text-zinc-600 flex flex-col items-center justify-start bg-zinc-50 p-6">
      <h1 className="text-4xl font-bold mb-4">NBA Player Info</h1>
      <p className="text-zinc-600 mb-6">
        Search your favorite NBA players below!
      </p>

      {/* The form is SSG */}
      <PlayerForm />
    </main>
  );
}
