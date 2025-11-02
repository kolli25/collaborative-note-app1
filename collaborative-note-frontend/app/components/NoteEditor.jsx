'use client';

import React, { useEffect, useState, useRef } from 'react';
import dynamic from 'next/dynamic';
import { useSelector, useDispatch } from 'react-redux';
import {
  updateNote,
  updateNoteVersions,
  selectNotes,
  selectActiveId,
} from '../store/notesSlice';
import { v4 as uuidv4 } from 'uuid';
import { Button, Card, CardHeader, CardBody, Input, Divider } from '@heroui/react';
import socket from '../lib/socket';
import 'react-quill/dist/quill.snow.css';


const ReactQuill = dynamic(() => import('react-quill'), { ssr: false });

export default function NoteEditor() {
  const dispatch = useDispatch();
  const notes = useSelector(selectNotes);
  const activeId = useSelector(selectActiveId);
  const active = notes.find((n) => n.id === activeId);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');
  const [typingUser, setTypingUser] = useState(''); 
  const typingTimeout = useRef(null);


  useEffect(() => {
    if (active) {
      if (!active.title || active.title === 'Untitled') {
        setTitle('');
      } else {
        setTitle(active.title);
      }
      setContent(active.content || '');
    } else {
      setTitle('');
      setContent('');
    }
  }, [active]);


  const save = () => {
    if (!activeId) return;

    setIsSaving(true);
    setSaveMessage('Saving...');

    const version = {
      id: uuidv4(),
      timestamp: new Date().toISOString(),
      content,
    };

    const updatedNote = {
      id: activeId,
      title: title.trim() === '' ? 'Untitled' : title,
      content,
      updatedAt: new Date().toISOString(),
    };

    dispatch(updateNote({ id: activeId, changes: updatedNote }));
    dispatch(updateNoteVersions({ id: activeId, version }));
    socket.emit('note:update', updatedNote);

    setTimeout(() => {
      setIsSaving(false);
      setSaveMessage('Saved');
      setTimeout(() => setSaveMessage(''), 2000);
    }, 800);
  };


  useEffect(() => {
    if (!activeId) return;
    const interval = setInterval(save, 10000);
    return () => clearInterval(interval);
  }, [activeId, title, content]);


  useEffect(() => {
    const handleNoteUpdated = (updatedNote) => {
      if (updatedNote.id === activeId) {
        dispatch(
          updateNote({
            id: updatedNote.id,
            changes: {
              title: updatedNote.title,
              content: updatedNote.content,
              updatedAt: updatedNote.updatedAt,
            },
          })
        );
      }
    };

    const handleTyping = (data) => {
      if (data.user && data.user !== 'You') {
        setTypingUser(data.user);
        clearTimeout(typingTimeout.current);
        typingTimeout.current = setTimeout(() => setTypingUser(''), 2000);
      }
    };

    socket.on('note:updated', handleNoteUpdated);
    socket.on('user:typing', handleTyping);

    return () => {
      socket.off('note:updated', handleNoteUpdated);
      socket.off('user:typing', handleTyping);
    };
  }, [activeId, dispatch]);


  const emitTyping = () => {
    socket.emit('typing', { user: 'You' }); 
  };


  if (!active)
    return (
      <div className="p-8 text-center text-default-500 text-lg">
         Select or create a note to start editing.
      </div>
    );

  return (
    <div className="p-6 w-full max-w-5xl mx-auto text-white">
      {/* Title Input */}
      <Input
        fullWidth
        variant="bordered"
        label="Note Title"
        placeholder="Enter the note title"
        value={title}
        onChange={(e) => {
          setTitle(e.target.value);
          emitTyping();
        }}
        className="mb-2 text-lg text-white"
      />

      {/* Typing Indicator */}
      {typingUser && (
        <p className="text-sm text-blue-400 animate-pulse mb-2">
          💬 {typingUser} is typing...
        </p>
      )}

      {/* Editor */}
      <Card className="rounded-2xl overflow-hidden mb-6 border border-slate-700 bg-slate-900/60 backdrop-blur-lg shadow-xl">
        <CardBody>
          <ReactQuill
            theme="snow"
            value={content}
            onChange={(value) => {
              setContent(value);
              emitTyping();
            }}
            className="[&_.ql-toolbar]:bg-slate-800 [&_.ql-toolbar]:border-b [&_.ql-toolbar]:p-2 [&_.ql-editor]:min-h-[300px] [&_.ql-editor]:text-white [&_.ql-editor]:text-base [&_.ql-container]:border-none"
          />
        </CardBody>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end mb-2">
        <Button
          color="primary"
          variant="shadow"
          onPress={save}
          className="px-6 py-2 font-semibold"
          isDisabled={isSaving}
        >
          Save & Create Version
        </Button>
      </div>

      {/*  Auto-Save Indicator */}
      {saveMessage && (
        <div className="text-sm text-gray-400 text-right animate-pulse mb-6">
          {saveMessage}
        </div>
      )}

      {/* Version History */}
      <Card className="rounded-2xl border border-slate-700 bg-slate-900/60 backdrop-blur-md shadow-md">
        <CardHeader>
          <h4 className="font-semibold text-lg flex items-center gap-2 text-white">
            Version History
          </h4>
        </CardHeader>
        <Divider className="border-slate-700" />
        <CardBody className="max-h-[250px] overflow-y-auto custom-scrollbar">
          {(active.versions || [])
            .slice()
            .reverse()
            .map((v) => (
              <div
                key={v.id}
                className="flex justify-between items-center py-2 border-b border-slate-800"
              >
                <span className="text-sm opacity-80">
                  {new Date(v.timestamp).toLocaleString()}
                </span>
                <Button
                  size="sm"
                  color="success"
                  variant="flat"
                  onPress={() => {
                    dispatch(
                      updateNote({
                        id: activeId,
                        changes: {
                          content: v.content,
                          updatedAt: new Date().toISOString(),
                        },
                      })
                    );
                    socket.emit('note:update', {
                      id: activeId,
                      title,
                      content: v.content,
                      updatedAt: new Date().toISOString(),
                    });
                  }}
                >
                   Restore
                </Button>
              </div>
            ))}
        </CardBody>
      </Card>
    </div>
  );
}
