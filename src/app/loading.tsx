export default function Loading() {
  return (
    <div
      className="mt-16 flex min-h-[calc(100svh-4rem)] items-center justify-center lg:mt-[4.25rem] lg:min-h-[calc(100svh-4.25rem)]"
      aria-busy="true"
      aria-label="Loading"
    >
      <div className="h-[2px] w-28 overflow-hidden rounded-full bg-[#e8eef4]">
        <span className="block h-full w-full origin-left animate-[loader-bar_0.9s_cubic-bezier(0.16,1,0.3,1)_infinite] bg-gradient-to-r from-[#15be40] to-[#0096ff]" />
      </div>
    </div>
  );
}
