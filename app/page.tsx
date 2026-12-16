export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Website demos</h1>
      <p className="mt-4 text-lg text-stone-600">
        Free one-page demos I build for small businesses, so they can see what a site could look like before
        deciding anything.
      </p>
      <a href="https://turuu-dev.vercel.app" className="mt-8 font-medium underline underline-offset-4">
        See my work at turuu-dev.vercel.app
      </a>
      <p className="mt-2 text-stone-500">Turuu</p>
    </main>
  );
}
