"use client";

import NoteList from "../components/NoteList";
import NoteEditor from "../components/NoteEditor";
import { Card, CardBody } from "@heroui/react";

export default function NotesPage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-black-900 to-black-800 text-white flex items-center justify-center p-4">
      <div className="w-full max-w-7xl h-[90vh] grid grid-cols-1 md:grid-cols-[320px_1fr] gap-4">
        {/* Sidebar */}
        <Card className="bg-white/10 backdrop-blur-md border border-white/20 shadow-lg">
          <CardBody className="p-4">
            <h2 className="text-xl font-semibold mb-4 text-blue-100 border-b border-white/10 pb-2">
              Your Notes
            </h2>
            <div className="h-[70vh] overflow-y-auto custom-scrollbar">
              <NoteList />
            </div>
          </CardBody>
        </Card>

        {/* Editor */}
        <Card className="bg-white/10 backdrop-blur-md border border-white/20 shadow-lg">
          <CardBody className="p-6 overflow-y-auto">
            <NoteEditor />
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
