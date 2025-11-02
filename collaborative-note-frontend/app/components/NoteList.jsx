'use client';
import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  addNote,
  setActiveNote,
  deleteNote,
  loadFromStorage,
  updateNote,
  selectNotes,
  selectActiveId,
} from '../store/notesSlice';
import { v4 as uuidv4 } from 'uuid';
import { Button, Card, CardHeader, CardBody } from '@heroui/react';
import socket from '../lib/socket';

export default function NoteList() {
  const dispatch = useDispatch();
  const notes = useSelector(selectNotes);
  const activeId = useSelector(selectActiveId);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    dispatch(loadFromStorage());
  }, [dispatch]);

  useEffect(() => {
    const handleNoteUpdated = (updatedNote) => {
      dispatch(updateNote({ id: updatedNote.id, changes: updatedNote }));
    };
    socket.on('note:updated', handleNoteUpdated);
    return () => socket.off('note:updated', handleNoteUpdated);
  }, [dispatch]);

  useEffect(() => {
    const handleNoteDeleted = (id) => {
      dispatch(deleteNote(id));
    };
    socket.on('note:deleted', handleNoteDeleted);
    return () => socket.off('note:deleted', handleNoteDeleted);
  }, [dispatch]);

  const handleNewNote = () => {
    const id = uuidv4();
    const newNote = {
      id,
      title: 'Untitled',
      content: '',
      versions: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    dispatch(addNote(newNote));
    dispatch(setActiveNote(id));
    socket.emit('note:update', newNote);
  };

  const handleSelect = (id) => dispatch(setActiveNote(id));
  const handleDelete = (e, id) => {
    if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
    dispatch(deleteNote(id));
    socket.emit('note:delete', id);
  };

  if (!mounted)
    return <div className="p-4 text-default-500">Loading notes...</div>;

  return (
    <div
      className="p-4 md:w-[300px] w-full overflow-y-auto"
      style={{
        overflowX: 'hidden',
        scrollbarWidth: 'thin',
        scrollbarColor: 'rgba(255,255,255,0.4) transparent',
      }}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-4 mr-4">
        <h3 className="text-lg font-semibold text-white">📝 Notes</h3>
        <Button color="primary" onPress={handleNewNote}>
          + New
        </Button>
      </div>

      {/* Empty state */}
      {notes.length === 0 && (
        <div className="opacity-70 text-sm text-white/80 bg-white/10 rounded-xl p-3">
          No notes yet — create one.
        </div>
      )}

      {/* Notes list */}
      <div className="space-y-3">
        {notes.map((note) => {
          const isActive = note.id === activeId;
          return (
            <Card
              key={note.id}
              isPressable
              onPress={() => handleSelect(note.id)}
              className={`transition-all border ${
                isActive
                  ? 'border-primary bg-blue-50/10'
                  : 'border-gray-200/10 bg-white/5'
              }`}
              style={{
                overflow: 'hidden', 
                wordWrap: 'break-word',
              }}
            >
              <CardHeader className="flex justify-between items-center cursor-pointer">
                <span
                  className={`font-semibold truncate ${
                    isActive ? 'text-blue-400' : 'text-white'
                  }`}
                >
                  {note.title || 'Untitled'}
                </span>
              </CardHeader>

              <CardBody className="text-sm text-gray-300">
                <div>
                  Last updated: {new Date(note.updatedAt).toLocaleString()}
                </div>

                {/* Delete button (div instead of Button to avoid nested <button>) */}
                <div className="mt-3 flex justify-end">
                  <div
                    onClick={(e) => handleDelete(e, note.id)}
                    className="text-red-400 hover:text-red-500 border border-red-500/40 rounded-md px-3 py-1 text-sm cursor-pointer transition-all hover:bg-red-500/10"
                  >
                     Delete
                  </div>
                </div>
              </CardBody>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
