export function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-12">
      <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
        {title}
      </h2>
      <p className="mt-2 text-lg leading-8 text-gray-600">
        {subtitle}
      </p>
    </div>
  );
}
