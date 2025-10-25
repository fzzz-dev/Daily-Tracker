import React, { useState } from 'react';
import { Calendar, Swords } from 'lucide-react';
import Clock from './components/Clock';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import DayCard from './components/DayCard';

const App = () => {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  
  // Get current day (0 = Sunday, 1 = Monday, etc.)
  const getCurrentDay = () => {
    const dayIndex = new Date().getDay();
    return days[dayIndex === 0 ? 6 : dayIndex - 1];
  };

  const [selectedDay, setSelectedDay] = useState(getCurrentDay());
  const [tasksByDay, setTasksByDay] = useState(() => {
    const initial = {};
    days.forEach(day => {
      initial[day] = [];
    });
    return initial;
  });

  const addTask = (taskText) => {
    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false,
      day: selectedDay
    };
    setTasksByDay(prev => ({
      ...prev,
      [selectedDay]: [...prev[selectedDay], newTask]
    }));
  };

  const toggleTask = (taskId) => {
    setTasksByDay(prev => ({
      ...prev,
      [selectedDay]: prev[selectedDay].map(task =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    }));
  };

  const deleteTask = (taskId) => {
    setTasksByDay(prev => ({
      ...prev,
      [selectedDay]: prev[selectedDay].filter(task => task.id !== taskId)
    }));
  };

  const getTaskStats = (day) => {
    const tasks = tasksByDay[day];
    return {
      total: tasks.length,
      completed: tasks.filter(t => t.completed).length
    };
  };

  return (
    <div className="app-container">
      {/* Header */}
      <div className="header">
        <div className="header-title-wrapper">
          <Swords size={40} className="header-icon" />
          <h1 className="header-title">
            DAILY QUEST LOG
          </h1>
          <Swords size={40} className="header-icon" />
        </div>
        <p className="header-subtitle">Level up by completing your daily quests</p>
      </div>

      {/* Clock */}
      <Clock />

      {/* Day Selection */}
      <div className="day-selection">
        <div className="section-header">
          <Calendar size={20} style={{ color: '#60a5fa' }} />
          <h2 className="section-title">SELECT DAY</h2>
        </div>
        <div className="day-grid">
          {days.map(day => {
            const stats = getTaskStats(day);
            return (
              <DayCard
                key={day}
                day={day}
                isSelected={selectedDay === day}
                taskCount={stats.total}
                completedCount={stats.completed}
                onClick={() => setSelectedDay(day)}
              />
            );
          })}
        </div>
      </div>

      {/* Task Management */}
      <div className="task-section">
        <div className="task-header">
          <h2 className="task-title">
            {selectedDay}'s Quests
          </h2>
          <div className="task-stats">
            <span>Total: {getTaskStats(selectedDay).total}</span>
            <span>Completed: {getTaskStats(selectedDay).completed}</span>
            <span>Remaining: {getTaskStats(selectedDay).total - getTaskStats(selectedDay).completed}</span>
          </div>
        </div>

        <TaskForm onAddTask={addTask} selectedDay={selectedDay} />
        <TaskList
          tasks={tasksByDay[selectedDay]}
          onToggleTask={toggleTask}
          onDeleteTask={deleteTask}
        />
      </div>

      {/* Footer */}
      <div className="footer">
        <p>Arise and conquer your daily challenges</p>
      </div>
    </div>
  );
};

export default App;