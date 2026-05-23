import { cn } from '../../lib/utils';

interface NeoBadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'danger' | 'info';
  className?: string;
}

export default function NeoBadge({ children, variant = 'default', className }: NeoBadgeProps) {
  const variants = {
    default: 'neo-badge',
    success: 'neo-badge-success',
    danger: 'neo-badge-danger',
    info: 'neo-badge-info',
  };

  return <span className={cn(variants[variant], className)}>{children}</span>;
}
