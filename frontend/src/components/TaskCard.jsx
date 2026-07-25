import React from 'react';
import { Calendar, Edit, Trash2, CheckCircle2, Circle } from 'lucide-react';

const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => {
  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date(new Date().setHours(0,0,0,0)) && task.status !== 'Completed';

  const handleStatusToggle = () => {
    const nextStatus = task.status === 'Completed' ? 'Pending' : 'Completed';
    onStatusChange(task.id, nextStatus);
  };

  return (
    <div className={`task-card glass-panel animate-fade-in ${task.status === 'Completed' ? 'completed-task' : ''}`}>
      <div className="task-header">
        <button 
          onClick={handleStatusToggle} 
          style={{ background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', marginTop: '2px', padding: 0 }}
          title={task.status === 'Completed' ? "Mark as Pending" : "Mark as Completed"}
        >
          {task.status === 'Completed' ? (
            <CheckCircle2 size={20} style={{ color: 'var(--status-completed)', flexShrink: 0 }} />
          ) : (
            <Circle size={20} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
          )}
        </button>
        <span className="task-title" style={{ flex: 1, marginLeft: '10px' }}>{task.title}</span>
      </div>

      <p className="task-desc">{task.description || 'No description provided.'}</p>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '1rem', flexWrap: 'wrap' }}>
        <span className={`badge badge-${task.priority.toLowerCase()}`}>
          {task.priority}
        </span>
        <span className={`badge badge-${task.status.replace(/\s+/g, '').toLowerCase()}`}>
          {task.status}
        </span>
      </div>

      <div className="task-meta">
        <div className="task-date" style={isOverdue ? { color: 'var(--priority-high)', fontWeight: '600' } : {}}>
          <Calendar size={14} />
          <span>{task.dueDate ? task.dueDate : 'No due date'}</span>
          {isOverdue && <span style={{ fontSize: '0.7rem', letterSpacing: '0.05em' }}>OVERDUE</span>}
        </div>

        <div className="task-actions">
          <button className="task-action-btn" onClick={() => onEdit(task)} title="Edit Task">
            <Edit size={14} />
          </button>
          <button className="task-action-btn delete" onClick={() => onDelete(task.id)} title="Delete Task">
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
