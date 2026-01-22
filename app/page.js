import TaskForm from './components/TaskForm'

async function getTasks() {
  const res = await fetch('http://localhost:3000/api/tasks', {
    cache: 'no-store'
  })
  return res.json()
}

export default async function HomePage() {
  const tasks = await getTasks()

  return (
    <main style={{ padding: 20 }}>
      <h1>Task Manager</h1>

      <TaskForm />

      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            {task.title}
            <form action={`/api/tasks?id=${task.id}`} method="POST">
              <button formMethod="delete">❌</button>
            </form>
          </li>
        ))}
      </ul>
    </main>
  )
}
