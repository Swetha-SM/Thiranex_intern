import React, { useState, useEffect, useCallback } from 'react';
import { Plus, Search, Loader, AlertCircle, Inbox } from 'lucide-react';
import API from '../services/api';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('DESC');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const params = {};
      if (statusFilter) params.status = statusFilter;
      if (priorityFilter) params.priority = priorityFilter;
      if (search.trim()) params.search = search.trim();
      if (sortBy) {
        params.sortBy = sortBy;
        params.order = sortOrder;
      }
      
      const response = await API.get('/tasks', { params });
      setTasks(response.data);
    } catch (err) {
      console.error('Error loading tasks:', err);
      setError('Failed to load tasks. Please try again later.');
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter, priorityFilter, sortBy, sortOrder]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchTasks();
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [search, statusFilter, priorityFilter, sortBy, sortOrder, fetchTasks]);

  const handleSaveTask = async (taskData) => {
    try {
      if (taskData.id) {
        const response = await API.put(`/tasks/${taskData.id}`, taskData);
        setTasks(prev => prev.map(t => (t.id === taskData.id ? response.data : t)));
      } else {
        const response = await API.post('/tasks', taskData);
        setTasks(prev => [response.data, ...prev]);
      }
    } catch (err) {
      console.error('Failed to save task:', err);
      throw err; // throw to be handled in Modal
    }
  };

  const handleDeleteTask = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await API.delete(`/tasks/${id}`);
        setTasks(prev => prev.filter(t => t.id !== id));
      } catch (err) {
        console.error('Failed to delete task:', err);
        setError('Failed to delete task. Please try again.');
      }
    }
  };

  const handleStatusChange = async (id, nextStatus) => {
    try {
      const response = await API.put(`/tasks/${id}`, { status: nextStatus });
      setTasks(prev => prev.map(t => (t.id === id ? response.data : t)));
    } catch (err) {
      console.error('Failed to update status:', err);
      setError('Failed to update task status.');
    }
  };

  const totalTasks = tasks.length;
  const pendingTasks = tasks.filter(t => t.status === 'Pending').length;
  const inProgressTasks = tasks.filter(t => t.status === 'In Progress').length;
  const completedTasks = tasks.filter(t => t.status === 'Completed').length;
  const highPriorityTasks = tasks.filter(t => t.priority === 'High' && t.status !== 'Completed').length;

  return (
    <div className="main-content">
      <div className="stats-grid animate-fade-in">
        <div className="stat-card glass-panel">
          <div className="stat-title">Total Tasks</div>
          <div className="stat-value">{totalTasks}</div>
        </div>
        <div className="stat-card glass-panel pending">
          <div className="stat-title">In Progress</div>
          <div className="stat-value">{pendingTasks + inProgressTasks}</div>
        </div>
        <div className="stat-card glass-panel completed">
          <div className="stat-title">Completed</div>
          <div className="stat-value">{completedTasks}</div>
        </div>
        <div className="stat-card glass-panel high">
          <div className="stat-title">High Priority</div>
          <div className="stat-value">{highPriorityTasks}</div>
        </div>
      </div>

      <div className="filter-bar glass-panel animate-fade-in" style={{ padding: '1rem' }}>
        <div className="search-wrapper">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            className="form-input search-input"
            placeholder="Search tasks by title or description..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="filter-actions">
          <select
            className="filter-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          <select
            className="filter-select"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
          >
            <option value="">All Priorities</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>

          <select
            className="filter-select"
            value={`${sortBy}-${sortOrder}`}
            onChange={(e) => {
              const [field, order] = e.target.value.split('-');
              setSortBy(field);
              setSortOrder(order);
            }}
          >
            <option value="createdAt-DESC">Newest Created</option>
            <option value="createdAt-ASC">Oldest Created</option>
            <option value="dueDate-ASC">Due Date (Soonest)</option>
            <option value="dueDate-DESC">Due Date (Latest)</option>
            <option value="priority-DESC">Priority (High to Low)</option>
          </select>

          <button className="btn-primary" onClick={() => { setSelectedTask(null); setIsModalOpen(true); }}>
            <Plus size={18} />
            <span>Add Task</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="auth-error animate-fade-in" style={{ marginBottom: '1.5rem' }}>
          <AlertCircle size={16} />
          <span>{error}</span>
        </div>
      )}

      {loading && tasks.length === 0 ? (
        <div className="loading-container glass-panel animate-fade-in">
          <Loader size={36} className="spinner" />
          <span>Loading dashboard content...</span>
        </div>
      ) : tasks.length === 0 ? (
        <div className="empty-state glass-panel animate-fade-in">
          <Inbox size={48} className="empty-state-icon" />
          <h3 className="empty-state-title">No tasks found</h3>
          <p className="empty-state-desc">
            {search || statusFilter || priorityFilter 
              ? "No tasks match your filter parameters. Try clearing some selections." 
              : "Get started by creating your very first task!"}
          </p>
          {!search && !statusFilter && !priorityFilter && (
            <button className="btn-primary" onClick={() => { setSelectedTask(null); setIsModalOpen(true); }}>
              <Plus size={18} />
              <span>Create Task</span>
            </button>
          )}
        </div>
      ) : (
        <div className="tasks-grid">
          {tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={(t) => { setSelectedTask(t); setIsModalOpen(true); }}
              onDelete={handleDeleteTask}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      )}

      <TaskModal
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); setSelectedTask(null); }}
        onSave={handleSaveTask}
        task={selectedTask}
      />
    </div>
  );
};

export default Dashboard;
