'use client';

import { useState } from 'react';
import { useDebounce } from 'use-debounce';
import { Toaster } from 'react-hot-toast';
import { useFetchNotesByTag } from '@/lib/api';
import NoteList from '@/components/NoteList/NoteList';
import Pagination from '@/components/Pagination/Pagination';
import SearchBox from '@/components/SearchBox/SearchBox';
import Modal from '@/components/Modal/Modal';
import NoteForm from '@/components/NoteForm/NoteForm';
import css from '../../NotesPage.module.css';

type Props = {
  tag: string;
};

export default function FilteredNotes({ tag }: Props) {
  const [currentPage, setCurrentPage] = useState(1);
  const [rawSearch, setRawSearch] = useState('');
  const [debouncedSearch] = useDebounce(rawSearch, 300);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data, isLoading, isError } = useFetchNotesByTag(
    currentPage,
    debouncedSearch,
    tag
  );

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setRawSearch(e.target.value);
    setCurrentPage(1);
  };

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox onChange={handleSearchChange} />

        {data?.totalPages && data.totalPages > 1 && (
          <Pagination
            pageCount={data.totalPages}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        )}

        <button onClick={() => setIsModalOpen(true)} className={css.button}>
          Create note +
        </button>
      </header>

      {isLoading && <p>Loading...</p>}
      {isError && <p>Error loading notes</p>}

      {data?.notes?.length ? (
        <NoteList notes={data.notes} />
      ) : (
        !isLoading && <p>No notes found</p>
      )}

      {isModalOpen && (
        <Modal onClose={() => setIsModalOpen(false)}>
          <NoteForm onClose={() => setIsModalOpen(false)} />
        </Modal>
      )}

      <Toaster />
    </div>
  );
}
