import type { ReactNode } from 'react';
import { pageById, type PageId } from '../lib/routes';
import { usePageMeta } from '../lib/seo';
import { PageTitle } from './primitives';

/** A top-level page: sets the page's meta and renders its title. The sections below manage their own width. */
export function SectionPage({ id, children }: { id: PageId; children: ReactNode }) {
  const page = pageById(id);
  usePageMeta({ title: page.label, description: page.description, path: page.path });

  return (
    <>
      <div className="pg-head">
        <PageTitle>{page.label}</PageTitle>
      </div>
      {children}
    </>
  );
}
