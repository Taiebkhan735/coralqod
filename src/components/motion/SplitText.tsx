interface SplitTextProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  delay?: number;
  by?: 'word' | 'char';
}

export function SplitText({
  text,
  className = '',
  as: Tag = 'h1',
}: SplitTextProps) {
  return <Tag className={className}>{text}</Tag>;
}
