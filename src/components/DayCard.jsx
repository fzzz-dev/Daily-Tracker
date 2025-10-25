import React from 'react';

const DayCard = ({ day, isSelected, taskCount, completedCount, onClick }) => {
  const progress = taskCount > 0 ? (completedCount / taskCount) * 100 : 0;

  return (
    <button
      onClick={onClick}
      className={`day-card ${isSelected ? 'selected' : ''}`}
    >
      <div className="day-card-content">
        <div className="day-card-name">
          {day}
        </div>
        <div className="day-card-count">
          {taskCount} quests
        </div>
        {taskCount > 0 && (
          <div className="day-card-progress">
            <div className="progress-bar-bg">
              <div
                className="progress-bar-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </button>
  );
};

export default DayCard;