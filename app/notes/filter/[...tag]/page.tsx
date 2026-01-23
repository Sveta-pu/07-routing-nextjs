import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';
import { fetchNotesByTag } from '@/lib/api';
import FilteredNotes from './FilteredNotes.client';

type Props = {
  params: Promise<{ tag: string[] }>;
};

export default async function FilteredNotesPage({ params }: Props) {
  const { tag } = await params;
  const tagValue = tag?.[0] || 'all';

  const queryClient = new QueryClient();
  await queryClient.prefetchQuery({
    queryKey: ['notes', 1, '', tagValue],
    queryFn: () => fetchNotesByTag(1, '', tagValue),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <FilteredNotes tag={tagValue} />
    </HydrationBoundary>
  );
}
