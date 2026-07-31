interface LiveBadgeProps {
  listeners?: number;
  small?: boolean;
}

export default function LiveBadge({ listeners, small = false }: LiveBadgeProps) {
  return (
    <div
      className={`flex items-center gap-1.5 rounded-full font-semibold tracking-wide ${
        small ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs'
      }`}
      style={{ background: 'rgba(34,197,94,0.15)', color: '#22C55E', border: '1px solid rgba(34,197,94,0.3)' }}
    >
      <span className="live-dot w-1.5 h-1.5 rounded-full inline-block" style={{ background: '#22C55E' }} />
      LIVE{listeners !== undefined && <span className="opacity-75 ml-0.5">· {listeners.toLocaleString()}</span>}
    </div>
  );
}
