import React, { useState } from 'react';
import { Plus } from 'lucide-react';

const TaskForm = ({ onAddTask, selectedDay }) => {
  const [taskText, setTaskText] = useState('');

  const handleSubmit = () => {
    if (taskText.trim()) {
      onAddTask(taskText.trim());
      setTaskText('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <div className="task-form">
      <div className="task-form-group">
        <input
          type="text"
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={`Add quest for ${selectedDay}...`}
          className="task-input"
        />
        <button onClick={handleSubmit} className="task-submit-btn">
          <Plus size={20} />
          <span className="btn-text-mobile-hide">Add Quest</span>
        </button>
      </div>
    </div>
  );
};

export default TaskForm;