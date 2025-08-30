// components/layout/Footer.tsx
export default function Footer() {
  return (
    <footer className="border-t bg-gray-50">
      <div className="mx-auto max-w-5xl px-6 py-6 grid gap-4 md:grid-cols-2">
        <div>
          <div className="font-semibold">Aula CEIP</div>
          <p className="text-sm text-gray-600">
            Portal de comunicación para la comunidad educativa del centro.
          </p>
        </div>
        <div className="md:justify-self-end">
          <div className="font-semibold">Legal</div>
          <a href="/legal/cookies" className="text-sm text-blue-600 hover:underline">
            Política de Cookies
          </a>
        </div>
      </div>
    </footer>
  );
}
