export default function ComingSoon({ title }: { title: string }) {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-16 md:py-24">
      <p className="text-leaf-dark font-semibold tracking-wide uppercase text-sm mb-3">
        One Care Foundation
      </p>
      <h1 className="text-4xl font-bold">{title}</h1>
      <div className="mt-4 h-1 w-16 bg-gold rounded" aria-hidden />
      <p className="text-muted mt-6 text-lg">This information will be available soon.</p>
    </div>
  );
}
