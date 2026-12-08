interface LogoProps {
  /** 'pine' for light backgrounds, 'light' for dark backgrounds */
  variant?: 'pine' | 'light';
  className?: string;
}

/** Client logo: M mountain mark with "MAB ECOLOGY" wordmark (traced from the supplied artwork). */
export function Logo({ variant = 'pine', className = '' }: LogoProps) {
  return (
    <img
      src={variant === 'light' ? '/mab-logo-light.svg' : '/mab-logo.svg'}
      alt="MAB Ecology"
      width={871}
      height={460}
      className={`block w-auto ${className}`}
      decoding="async"
    />
  );
}
