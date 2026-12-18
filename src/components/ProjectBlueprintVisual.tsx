interface ProjectBlueprintVisualProps {
  variant: 'nav-shell' | 'monograph-cv';
}

export default function ProjectBlueprintVisual({
  variant,
}: ProjectBlueprintVisualProps) {
  if (variant === 'nav-shell') {
    return (
      <div
        className="w-full h-full bg-[#F4F4F5] p-5 sm:p-7 flex flex-col justify-between gap-4 select-none"
        aria-hidden="true"
      >
        {/* Simulated Desktop Browser Frame showing Flexbox 3-Zone Header */}
        <div className="bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl p-4 shadow-xs">
          <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#E4E4E7]">
            <div className="h-2.5 w-16 rounded-xs bg-[#111113]" />
            <div className="flex items-center gap-2.5">
              <div className="h-2 w-8 rounded-xs bg-[#A1A1AA]" />
              <div className="h-2 w-10 rounded-xs bg-[#A1A1AA]" />
              <div className="h-2 w-8 rounded-xs bg-[#A1A1AA]" />
              <div className="h-2 w-9 rounded-xs bg-[#A1A1AA]" />
            </div>
            <div className="h-5 w-14 rounded-md bg-[#2563EB]" />
          </div>
          <div className="grid grid-cols-12 gap-3 pt-4">
            <div className="col-span-7 space-y-2">
              <div className="h-3 w-4/5 rounded-xs bg-[#111113]" />
              <div className="h-2 w-full rounded-xs bg-[#D4D4D8]" />
              <div className="h-2 w-5/6 rounded-xs bg-[#D4D4D8]" />
            </div>
            <div className="col-span-5 h-14 rounded-lg bg-[#E4E4E7]" />
          </div>
        </div>

        {/* Simulated Mobile Breakpoint Frame */}
        <div className="flex items-end justify-between gap-4">
          <div className="w-40 bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl p-3 shadow-xs">
            <div className="flex items-center justify-between pb-2 border-b border-[#E4E4E7]">
              <div className="h-2 w-12 rounded-xs bg-[#111113]" />
              <div className="space-y-1">
                <div className="h-0.5 w-3.5 bg-[#111113]" />
                <div className="h-0.5 w-3.5 bg-[#111113]" />
              </div>
            </div>
            <div className="mt-2.5 space-y-1.5">
              <div className="h-2 w-3/4 rounded-xs bg-[#2563EB]/25" />
              <div className="h-2 w-2/3 rounded-xs bg-[#E4E4E7]" />
              <div className="h-2 w-4/5 rounded-xs bg-[#E4E4E7]" />
            </div>
          </div>

          <div className="text-right font-mono-tabular text-[11px] text-[#52525B]">
            <p className="font-semibold text-[#111113]">display: flex</p>
            <p>justify-content: space-between</p>
            <p>gap: 2rem · 375px / 1440px</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="w-full h-full bg-[#F4F4F5] p-5 sm:p-7 flex flex-col justify-between gap-4 select-none"
      aria-hidden="true"
    >
      {/* Simulated A4 / CSS Grid Monograph CV Sheet */}
      <div className="bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl p-5 shadow-xs space-y-4">
        <div className="flex items-baseline justify-between border-b border-[#E4E4E7] pb-3">
          <div className="space-y-1.5">
            <div className="h-3.5 w-32 rounded-xs bg-[#111113]" />
            <div className="h-2 w-24 rounded-xs bg-[#2563EB]" />
          </div>
          <div className="h-2 w-20 rounded-xs bg-[#A1A1AA]" />
        </div>

        {/* 2-Column Grid Rows */}
        <div className="grid grid-cols-12 gap-3 pt-1">
          <div className="col-span-4 space-y-1.5">
            <div className="h-2 w-16 rounded-xs bg-[#71717A]" />
            <div className="h-1.5 w-12 rounded-xs bg-[#D4D4D8]" />
          </div>
          <div className="col-span-8 space-y-1.5">
            <div className="h-2.5 w-4/5 rounded-xs bg-[#111113]" />
            <div className="h-1.5 w-full rounded-xs bg-[#D4D4D8]" />
            <div className="h-1.5 w-5/6 rounded-xs bg-[#D4D4D8]" />
          </div>
        </div>

        <div className="grid grid-cols-12 gap-3 pt-2 border-t border-[#F4F4F5]">
          <div className="col-span-4 space-y-1.5">
            <div className="h-2 w-14 rounded-xs bg-[#71717A]" />
            <div className="h-1.5 w-10 rounded-xs bg-[#D4D4D8]" />
          </div>
          <div className="col-span-8 space-y-1.5">
            <div className="h-2.5 w-3/4 rounded-xs bg-[#111113]" />
            <div className="h-1.5 w-full rounded-xs bg-[#D4D4D8]" />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between font-mono-tabular text-[11px] text-[#52525B]">
        <span>@media print · A4 Ready</span>
        <span className="font-semibold text-[#111113]">grid-template-columns: 180px 1fr</span>
      </div>
    </div>
  );
}
