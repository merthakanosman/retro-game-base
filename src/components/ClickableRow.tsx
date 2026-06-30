'use client';

import { useRouter } from 'next/navigation';
import type { ReactNode } from 'react';

interface Props {
  href: string;
  className?: string;
  children: ReactNode;
}

export function ClickableRow({ href, className, children }: Props) {
  const router = useRouter();
  return (
    <tr
      className={className}
      onClick={() => router.push(href)}
    >
      {children}
    </tr>
  );
}
