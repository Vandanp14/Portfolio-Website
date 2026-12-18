import { usePageMeta } from '../lib/seo';
import { ButtonLink, PageTitle, Shell } from './primitives';

export function NotFound() {
  usePageMeta({ title: 'Page not found', noindex: true });

  return (
    <Shell className="py-12 sm:py-20">
      <PageTitle>Page not found</PageTitle>
      <p className="mt-6 text-[20px] text-[var(--text-2)]">There is nothing at this address.</p>
      <div className="mt-8">
        <ButtonLink to="/" variant="primary">
          Go back home
        </ButtonLink>
      </div>
    </Shell>
  );
}
