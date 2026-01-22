import { NextResponse } from 'next/server'

let tasks = [
  { id: 1, title: 'Learn Next.js' },
  { id: 2, title: 'Build a demo project' }
]

// GET /api/tasks
export async function GET() {
  return NextResponse.json(tasks)
}

// POST /api/tasks
export async function POST(request) {
  const body = await request.json()
  const newTask = {
    id: Date.now(),
    title: body.title
  }
  tasks.push(newTask)
  return NextResponse.json(newTask)
}

// DELETE /api/tasks?id=xxx
export async function DELETE(request) {
  const { searchParams } = new URL(request.url)
  const id = Number(searchParams.get('id'))
  tasks = tasks.filter(task => task.id !== id)
  return NextResponse.json({ success: true })
}
