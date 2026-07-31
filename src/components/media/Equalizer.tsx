interface EqualizerProps {
  size?: 'sm' | 'lg';
  color?: string;
  paused?: boolean;
}

export default function Equalizer({ size = 'sm', color = '#7c3aed', paused = false }: EqualizerProps) {
  const barCount = size === 'lg' ? 8 : 5;
  const height = size === 'lg' ? 'h-16' : 'h-6';
  const barClass = size === 'lg' ? 'eq-lg' : 'eq-bar';

  return (
    <div className={`flex items-end gap-[3px] ${height}`} style={{ opacity: paused ? 0.35 : 1 }}>
      {Array.from({ length: barCount }).map((_, i) => (
        <div
          key={i}
          className={`w-[3px] rounded-full ${paused ? '' : barClass}`}
          style={{
            background: color,
            height: paused ? `${([8, 14, 6, 20, 10, 16, 8, 12][i] ?? 8)}px` : undefined,
            animationPlayState: paused ? 'paused' : 'running',
          }}
        />
      ))}
    </div>
  );
}
