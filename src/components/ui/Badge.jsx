export function Badge({ tone = 'neutral', children }) {
  return <span className={`badge badge--${tone}`}>{children}</span>;
}

const LEVEL_TONES = { Beginner: 'green', Intermediate: 'amber', Advanced: 'purple' };

export function LevelBadge({ level }) {
  return <Badge tone={LEVEL_TONES[level] ?? 'neutral'}>{level}</Badge>;
}
