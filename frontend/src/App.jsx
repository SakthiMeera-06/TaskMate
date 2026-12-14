import { useEffect, useState } from 'react';
import './App.css';

const API_URL = 'http://localhost:5000/api/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [status, setStatus] = useState('Pending');
  const [dueDate, setDueDate] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchTasks = async () => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Unable to load tasks');
      const data = await response.json();
      setTasks(data);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError('Please enter a task title.');
      return;
    }

    const taskData = { title, description, priority, status, dueDate: dueDate || null };
    try {
      const response = await fetch(
        editingId ? `${API_URL}/${editingId}` : API_URL,
        {
          method: editingId ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(taskData),
        }
      );

      if (!response.ok) throw new Error('Unable to save task');

      resetForm();
      fetchTasks();
    } catch (err) {
      setError(err.message);
    }
  };

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setPriority('Medium');
    setStatus('Pending');
    setEditingId(null);
    setError('');
  };

  const editTask = (task) => {
    setTitle(task.title);
    setDescription(task.description);
    setPriority(task.priority);
    setStatus(task.status);
    setEditingId(task._id);
  };

  const deleteTask = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error('Unable to delete task');
      fetchTasks();
    } catch (err) {
      setError(err.message);
    }
  };

  const completed = tasks.filter(t => t.status === 'Completed').length;
  const pending = tasks.filter(t => t.status === 'Pending').length;
  const inProgress = tasks.filter(t => t.status === 'In Progress').length;

  return (
    <div className="app">
      <header className="header">
        <h1>TaskMate</h1>
        <p>Organize your work. Achieve your goals.</p>
      </header>

      <main className="container">
        <section className="stats">
          <div className="stat-card">
            <h3>Total Tasks</h3>
            <p>{tasks.length}</p>
          </div>
          <div className="stat-card">
            <h3>Pending</h3>
            <p>{pending}</p>
          </div>
          <div className="stat-card">
            <h3>In Progress</h3>
            <p>{inProgress}</p>
          </div>
          <div className="stat-card">
            <h3>Completed</h3>
            <p>{completed}</p>
          </div>
        </section>

        <section className="form-card">
          <h2>{editingId ? 'Edit Task' : 'Add a New Task'}</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Enter task title"
              value={title}
              onChange={e => setTitle(e.target.value)}
            />

            <textarea
              placeholder="Enter task description"
              value={description}
              onChange={e => setDescription(e.target.value)}
            />

            <div className="form-row">
              <select value={priority} onChange={e => setPriority(e.target.value)}>
                <option value="Low">Low Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="High">High Priority</option>
              </select>

              <select value={status} onChange={e => setStatus(e.target.value)}>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <div className="form-row">
              <button type="submit">
                {editingId ? 'Update Task' : 'Add Task'}
              </button>
              {editingId && (
                <button type="button" className="cancel" onClick={resetForm}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        {error && <p className="error">{error}</p>}

        <section className="tasks-section">
          <h2>My Tasks</h2>

          {loading ? (
            <p>Loading tasks...</p>
          ) : tasks.length === 0 ? (
            <p>No tasks yet. Add your first task!</p>
          ) : (
            <div className="task-list">
              {tasks.map(task => (
                <div className="task-card" key={task._id}>
                  <div>
                    <h3>{task.title}</h3>
                    <p>{task.description}</p>
                    <span className="tag">{task.priority} Priority</span>
                    <span className="tag">{task.status}</span>
                  </div>

                  <div className="actions">
                    <button onClick={() => editTask(task)}>Edit</button>
                    <button className="delete" onClick={() => deleteTask(task._id)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;