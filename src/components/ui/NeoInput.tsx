import { forwardRef } from 'react';
import { cn } from '../../lib/utils';

interface NeoInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const NeoInput = forwardRef<HTMLInputElement, NeoInputProps>(
  ({ label, error, className, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block mb-2 text-sm font-bold uppercase tracking-wider">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={cn('neo-input', error && 'border-neo-danger', className)}
          {...props}
        />
        {error && (
          <p className="mt-1 text-sm text-neo-danger font-medium">{error}</p>
        )}
      </div>
    );
  }
);

NeoInput.displayName = 'NeoInput';

export default NeoInput;
