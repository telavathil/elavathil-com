export function BackgroundLayer() {
  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      <picture>
        <source
          media="(max-aspect-ratio: 3/4)"
          srcSet="/images/streetscape-mobile.png"
        />
        <source
          media="(max-aspect-ratio: 5/4)"
          srcSet="/images/streetscape-tablet.png"
        />
        <img
          src="/images/streetscape-desktop.png"
          alt=""
          className="h-full w-full scale-105 object-cover opacity-60 blur-md"
        />
      </picture>
    </div>
  );
}
