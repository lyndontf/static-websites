'use client';

import { useSitePathname } from '@/lib/useSitePathname';
import { ReactNode } from 'react';

interface LayoutWrapperProps {
  children: ReactNode;
  footer: ReactNode;
  isCmsSite?: boolean;
}

export default function LayoutWrapper({ children, footer, isCmsSite }: LayoutWrapperProps) {
  const pathname = useSitePathname();
  const isLandingPage = pathname.startsWith('/lp/');
  // CMS sites embed their own nav/footer in the HTML content
  const hideFooter = isLandingPage || isCmsSite;
  return (
    <>
      <main id="main" className="flex-1 bg-white">{children}</main>
      {!hideFooter && <div id="site-footer">{footer}</div>}
    </>
  );
}
