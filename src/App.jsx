import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [newTaskTime, setNewTaskTime] = useState('');
  const [filter, setFilter] = useState('all');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');
  const [editingTime, setEditingTime] = useState('');

  const formatTaskTime = dateTimeString => {
    if (!dateTimeString) return '';
    const date = new Date(dateTimeString);
    return date.toLocaleString([], {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  useEffect(() => {
    const storedTasks = localStorage.getItem('todoTasks');
    if (storedTasks) {
      setTasks(JSON.parse(storedTasks));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('todoTasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    const trimmedTask = newTask.trim();
    if (!trimmedTask || !newTaskTime) return;

    const task = {
      id: Date.now(),
      text: trimmedTask,
      time: newTaskTime,
      completed: false,
    };

    setTasks(prev => [task, ...prev]);
    setNewTask('');
    setNewTaskTime('');
  };

  const deleteTask = id => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const toggleComplete = id => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const startEdit = task => {
    setEditingId(task.id);
    setEditingText(task.text);
    setEditingTime(task.time || '');
  };

  const saveEdit = id => {
    const trimmedText = editingText.trim();
    if (!trimmedText || !editingTime) return;

    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, text: trimmedText, time: editingTime } : task
      )
    );
    setEditingId(null);
    setEditingText('');
    setEditingTime('');
  };

  const clearAll = () => {
    setTasks([]);
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'completed') return task.completed;
    if (filter === 'pending') return !task.completed;
    return true;
  });

  return (
    <div className="app-container">
      <div className="todo-card">
        <h1>My To-Do List</h1>

        <div className="input-row">
          <input
            type="text"
            placeholder="Add a new task"
            value={newTask}
            onChange={e => setNewTask(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addTask()}
          />
          <input
            type="datetime-local"
            className="time-input"
            value={newTaskTime}
            onChange={e => setNewTaskTime(e.target.value)}
          />
          <button className="primary-btn" onClick={addTask}>
            Add
          </button>
        </div>

        <div className="filter-row">
          <button
            className={filter === 'all' ? 'active' : ''}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button
            className={filter === 'completed' ? 'active' : ''}
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>
          <button
            className={filter === 'pending' ? 'active' : ''}
            onClick={() => setFilter('pending')}
          >
            Pending
          </button>
        </div>

        {filteredTasks.length === 0 ? (
          <p className="empty-message">No tasks here. Add a task to get started.</p>
        ) : (
          <ul className="task-list">
            {filteredTasks.map(task => (
              <li key={task.id} className="task-item">
                <label className="task-label">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleComplete(task.id)}
                  />
                  {editingId === task.id ? (
                    <div className="edit-row">
                      <input
                        className="edit-input"
                        value={editingText}
                        onChange={e => setEditingText(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && saveEdit(task.id)}
                      />
                      <input
                        type="datetime-local"
                        className="edit-time-input"
                        value={editingTime}
                        onChange={e => setEditingTime(e.target.value)}
                      />
                    </div>
                  ) : (
                    <div className="task-details">
                      <span className={task.completed ? 'completed' : ''}>
                        {task.text}
                      </span>
                      <span className="task-time">{formatTaskTime(task.time)}</span>
                    </div>
                  )}
                </label>

                <div className="actions">
                  {editingId === task.id ? (
                    <button className="secondary-btn" onClick={() => saveEdit(task.id)}>
                      Save
                    </button>
                  ) : (
                    <button className="secondary-btn" onClick={() => startEdit(task)}>
                      Edit
                    </button>
                  )}
                  <button className="danger-btn" onClick={() => deleteTask(task.id)}>
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="footer-row">
          <span>{tasks.length} task{tasks.length === 1 ? '' : 's'}</span>
          <button className="danger-btn" onClick={clearAll} disabled={tasks.length === 0}>
            Clear All
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
