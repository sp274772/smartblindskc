type LogoProps = {
  className?: string;
  /** Lightens the top rail. On by default when the text is white, as in the footer. */
  onDark?: boolean;
};

export function Logo({
  className = '',
  onDark = className.split(' ').includes('text-white'),
}: LogoProps) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg className="shrink-0" width="41" height="32" viewBox="155 124 714 564" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
        <rect x="155" y="124" width="714" height="48.5" rx="8" fill={onDark ? '#fffdf8' : '#5e4935'} />
        <path d="M204 205H820V294Q512 351 204 294Z" fill="#e7dcca" />
        <path d="M204 326.5H820V415.5Q512 472.5 204 415.5Z" fill="#cebaa3" />
        <path d="M204 448H820V537Q512 594 204 537Z" fill="#b5997b" />
        <path d="M204 569.5H820V658.5Q512 715.5 204 658.5Z" fill="#9c7953" />
      </svg>
      <span className="font-semibold text-xl tracking-tight">
        SmartBlinds<span className={onDark ? 'text-stone-400' : 'text-stone-500'}>KC</span>
      </span>
    </div>
  );
}
