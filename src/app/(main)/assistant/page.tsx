import Chat from "./Chat";

export default function AssistantPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold">Harvest assistant</h1>
      <p className="mb-6 mt-2">Tell it what you need and it suggests open batches.</p>
      <Chat />
    </section>
  );
}