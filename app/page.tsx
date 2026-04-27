"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

type Book = {
  id: number
  title: string
  author: string
}

export default function Home() {
  const [books, setBooks] = useState<Book[]>([
    { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
    { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee" },
    { id: 3, title: "1984", author: "George Orwell" },
  ])

  const [search, setSearch] = useState("")
  const [title, setTitle] = useState("")
  const [author, setAuthor] = useState("")
  const [editingId, setEditingId] = useState<number | null>(null)

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())
  )

  const handleAddOrEdit = () => {
    if (!title || !author) return

    if (editingId) {
      setBooks((prev) =>
        prev.map((book) =>
          book.id === editingId ? { ...book, title, author } : book
        )
      )
      setEditingId(null)
    } else {
      setBooks((prev) => [
        ...prev,
        { id: Date.now(), title, author },
      ])
    }

    setTitle("")
    setAuthor("")
  }

  const handleRemove = (id: number) => {
    setBooks((prev) => prev.filter((book) => book.id !== id))
  }

  const handleEdit = (book: Book) => {
    setTitle(book.title)
    setAuthor(book.author)
    setEditingId(book.id)
  }

  return (
    <main className="flex justify-center items-center py-10 px-4">
      <div className="bg-white shadow-xl rounded-2xl w-full max-w-2xl p-6 space-y-6">

        {/* Header */}
        <div className="bg-slate-800 text-white rounded-xl px-6 py-4 text-lg font-semibold">
          Library Management System
        </div>

        {/* Search */}
        <div className="flex gap-2">
          <Input
            placeholder="Search books..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Add / Edit */}
        <div className="flex gap-2">
          <Input
            placeholder="Book Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <Input
            placeholder="Author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
          <Button onClick={handleAddOrEdit}>
            {editingId ? "Update" : "Add Book"}
          </Button>
        </div>

        {/* Book List */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-slate-700">
            Current Books
          </h2>

          {filteredBooks.map((book) => (
            <Card key={book.id} className="flex justify-between items-center">
              <div>
                <p className="font-semibold text-lg">{book.title}</p>
                <p className="text-sm text-slate-500">
                  by {book.author}
                </p>
              </div>

              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  onClick={() => handleEdit(book)}
                >
                  Edit
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => handleRemove(book.id)}
                >
                  Remove
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </main>
  )
}
