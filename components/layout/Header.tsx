// components/layout/Header.tsx
export default function Header() {
  return (
    <header className="border-b bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/50">
      <div className="mx-auto max-w-5xl px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md border">📘</span>
          <span className="font-semibold">Aula CEIP</span>
        </div>

        <nav className="text-sm">
          <a href="/" className="px-2 py-1 hover:underline">Inicio</a>
          <a href="/avisos" className="px-2 py-1 hover:underline">Avisos</a>
          <a href="/legal/cookies" className="px-2 py-1 hover:underline">Cookies</a>
        </nav>
      </div>
    </header>
  );
}
