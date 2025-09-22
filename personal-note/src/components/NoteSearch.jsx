import React from 'react';

function NoteSearch({ onSearch }) {
  const onSearchChangeHandler = (event) => {
    onSearch(event.target.value);
  };

  return (
    <div className="note-search">
      <input
        type="text"
        placeholder="Cari catatan..."
        onChange={onSearchChangeHandler}
      />
    </div>
  );
}

export default NoteSearch;