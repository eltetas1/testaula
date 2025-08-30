// app/page.tsx
export default function Home() {
  return (
    <main className="mx-auto max-w-5xl p-6 space-y-6">
      <section>
        <h1 className="text-2xl font-bold">Aula CEIP</h1>
        <p className="text-sm text-gray-600">
          Home provisional. Conectaremos Firestore después.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Avisos</h2>
        <div className="rounded-lg border p-4 text-gray-700">
          Aquí listaremos los últimos avisos publicados.
        </div>
      </section>
    </main>
  );
}
