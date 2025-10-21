export default function Header({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <header className="w-full max-w-4xl text-center">
      <h1 className="text-4xl font-bold mb-2">{title}</h1>
      <p className="text-lg text-neutral-600">{description}</p>
    </header>
  );
}
