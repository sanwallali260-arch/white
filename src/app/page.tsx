// app/page.tsx

export default function Home() {
  return (
    <main
      className="flex min-h-screen items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: "url('lali1')" }}
    >
      <div className="text-center">
        <h1 className="text-5xl font-bold text-white drop-shadow-lg mb-6">
          Welcome to My Website
        </h1>
        <button className="px-6 py-3 bg-white text-gray-900 font-semibold rounded-xl shadow-md hover:bg-gray-200 transition">
          Get Started
        </button>
      </div>
    </main>
  );
}
