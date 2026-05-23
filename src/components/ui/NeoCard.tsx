import { forwardRef } from 'react';
import { cn } from '../../lib/utils';

interface NeoCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hover?: boolean;
  interactive?: boolean;
}

const NeoCard = forwardRef<HTMLDivElement, NeoCardProps>(
  ({ children, className, hover = true, interactive = false, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'neo-card',
          !hover && 'hover:transform-none hover:shadow-neo',
          interactive && 'cursor-pointer',
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

NeoCard.displayName = 'NeoCard';

export default NeoCard;
