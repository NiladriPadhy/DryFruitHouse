import Image from 'next/image';
import { cn } from '@/lib/utils';

type BaseProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

type FillProps = BaseProps & {
  fill: true;
  width?: never;
  height?: never;
};

type FixedProps = BaseProps & {
  fill?: false;
  width: number;
  height: number;
};

type OptimizedImageProps = FillProps | FixedProps;

/**
 * Thin wrapper over next/image enforcing the project's image policy
 * (Constitution Principle III): explicit dimensions to prevent CLS, responsive
 * `sizes`, and lazy-loading by default (eager only when `priority`). Source
 * images should already be in a modern format (WebP/AVIF) or vector (SVG).
 */
export function OptimizedImage(props: OptimizedImageProps) {
  const { src, alt, className, priority = false, sizes } = props;

  if (props.fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes ?? '100vw'}
        priority={priority}
        className={cn('object-cover', className)}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={props.width}
      height={props.height}
      sizes={sizes}
      priority={priority}
      className={className}
    />
  );
}
