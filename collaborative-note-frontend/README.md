#  Collaborative Note-Taking App

A real-time **Collaborative Notes Platform** built using the **MERN stack** with **Socket.io** for instant updates between users.  
It allows multiple users to create, edit, and manage notes together — with automatic saving, version history, and live collaboration.

---

##  Features

###  Core Functionality
- **Real-time Collaboration** — Changes appear instantly for all connected users using Socket.io.
- **Auto-Save** — Notes are saved automatically as you type with a smooth “Saving…” indicator.
- **Version History** — Each note keeps a history of edits so users can review or restore older versions.
- **Add / Delete / Edit Notes** — Simple, intuitive interface for creating and managing notes.
- **Persistent Storage** — Notes are stored locally and can also sync via backend API.
- **Responsive UI** — Clean modern layout with a grey-neutral gradient theme.

###  Collaborative Enhancements
- Shows “User X is typing…” when multiple users are editing the same note (optional feature).
- Live synchronization powered by **Socket.io events** (`note:update`, `note:delete`).

###  User Interface
- Built with **NextUI / Heroui** components + **TailwindCSS v4** styling.
- Smooth gradients and subtle transitions.
- Clear typography and color palette for professional feel.

---

##  Tech Stack

| Layer | Technology Used |
|-------|-----------------|
| Frontend | React (Next.js style client components) |
| State Management | Redux Toolkit |
| Styling | TailwindCSS v4 + Heroui (NextUI) |
| Backend | Node.js + Express |
| Realtime | Socket.io |
| Utilities | UUID for note IDs |
| Version Control | Git & GitHub |

---

##  Folder Structure

