import React from 'react';
import { Trash2, Check, Swords } from 'lucide-react';

const TaskList = ({ tasks, onToggleTask, onDeleteTask }) => {
  return (
    <div className="task-list">
      {tasks.length === 0 ? (
        <div className="empty-state">
          <Swords size={48} className="empty-state-icon" />
          <p>No quests assigned. Add your first quest!</p>
        </div>
      ) : (
        tasks.map((task) => (
          <div
            key={task.id}
            className={`task-item ${task.completed ? 'completed' : ''}`}
          >
            <button
              onClick={() => onToggleTask(task.id)}
              className={`task-checkbox ${task.completed ? 'completed' : ''}`}
            >
              {task.completed && <Check size={16} />}
            </button>
            <span className={`task-text ${task.completed ? 'completed' : ''}`}>
              {task.text}
            </span>
            <button
              onClick={() => onDeleteTask(task.id)}
              className="task-delete-btn"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default TaskList;