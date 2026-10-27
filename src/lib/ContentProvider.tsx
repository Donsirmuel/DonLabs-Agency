import React, { createContext, useContext } from 'react';
import { defaultContent, type SiteContent } from './siteData';

type ContentContextValue = {
  content: SiteContent;
};

type ContentProviderProps = React.PropsWithChildren;

const ContentContext = createContext<ContentContextValue | undefined>(undefined);

/**
 * Read-only content provider.
 *
 * The site is built from `defaultContent` at build time and rendered from the
 * same object in the browser. Deliberately no localStorage cache: stale cached
 * content would make the React render disagree with the static HTML.
 */
export const ContentProvider = ({ children }: ContentProviderProps) => {
  return (
    <ContentContext.Provider value={{ content: defaultContent }}>
      {children}
    </ContentContext.Provider>
  );
};

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error('useContent must be used within ContentProvider');
  return ctx;
}
