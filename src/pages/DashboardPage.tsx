import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api, getAuthToken } from '../api';
import { PlusCircle, Trash2 } from 'lucide-react';
import './DashboardPage.css';

export const DashboardPage = () => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // New task form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    const token = getAuthToken();
    if (!token) {
      navigate('/login');
      return;
    }
    fetchTasks();
  }, [navigate]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const data = await api.tasks.getAll();
      // Adjust according to the API's actual response structure. 
      // Assuming the API returns an array directly or { tasks: [] }
      setTasks(Array.isArray(data) ? data : data.tasks || []);
    } catch (err: any) {
      setError('Failed to load tasks. ' + err.message);
      if (err.message.includes('Auth') || err.message.includes('token')) {
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;
    
    try {
      setCreating(true);
      await api.tasks.create({ title, description });
      // Depending on API response, we either add it to state or refetch
      // Typically `newTask` might be the task object itself.
      // We'll refetch to be safe and ensure consistency.
      await fetchTasks();
      setTitle('');
      setDescription('');
    } catch (err: any) {
      setError('Failed to create task. ' + err.message);
    } finally {
      setCreating(false);
    }
  };

  const handleDeleteTask = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    
    try {
      await api.tasks.delete(id);
      setTasks(tasks.filter(t => t._id !== id && t.id !== id));
    } catch (err: any) {
      setError('Failed to delete task. ' + err.message);
    }
  };

  return (
    <div className="dashboard-page">
      <div className="container dashboard-container">
        
        <div className="dashboard-header">
          <h1>Your Tasks Portfolio</h1>
          <div className="portfolio-balance">
            <span className="balance-label">Total Tasks</span>
            <span className="balance-value">{tasks.length}</span>
          </div>
        </div>

        {error && <div className="auth-error">{error}</div>}

        <div className="dashboard-content">
          <div className="tasks-main">
            <div className="dashboard-card">
              <div className="card-header">
                <h2>Active Tasks</h2>
              </div>
              
              {loading ? (
                <div className="loading-state">Loading tasks...</div>
              ) : tasks.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">📝</div>
                  <h3>No tasks yet</h3>
                  <p>Create your first task to start managing your workflow.</p>
                </div>
              ) : (
                <div className="tasks-list">
                  {tasks.map((task: any) => (
                    <div key={task._id || task.id} className="task-item">
                      <div className="task-info">
                        <h4 className="task-title">{task.title}</h4>
                        {task.description && <p className="task-desc">{task.description}</p>}
                      </div>
                      <div className="task-actions">
                        <span className="task-status">{task.completed ? 'Completed' : 'Pending'}</span>
                        <button 
                          className="btn-icon delete-btn" 
                          onClick={() => handleDeleteTask(task._id || task.id)}
                          title="Delete task"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="tasks-sidebar">
            <div className="dashboard-card">
              <div className="card-header">
                <h2>Create New Task</h2>
              </div>
              <form onSubmit={handleCreateTask} className="create-task-form">
                <div className="form-group">
                  <label className="input-label">Title</label>
                  <input 
                    type="text" 
                    className="input-field" 
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="E.g., Complete project presentation"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="input-label">Description (Optional)</label>
                  <textarea 
                    className="input-field" 
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Add more details..."
                    rows={3}
                  />
                </div>
                <button type="submit" className="btn-primary w-full" disabled={creating}>
                  {creating ? 'Creating...' : <><PlusCircle size={18} style={{marginRight: '8px'}} /> Add Task</>}
                </button>
              </form>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
