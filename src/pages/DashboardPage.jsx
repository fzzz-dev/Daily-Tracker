import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Swords, LogOut } from 'lucide-react';
import Clock from '../components/Clock';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import DayCard from '../components/DayCard';
import { supabase } from '../lib/supabase';

const DashboardPage = () => {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const navigate = useNavigate();
  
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
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Get current user
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
    });

    loadAllTasks();
  }, []);

  const loadAllTasks = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .order('created_at', { ascending: true });

      if (error) throw error;

      const tasksByDayMap = {};
      days.forEach(day => {
        tasksByDayMap[day] = [];
      });

      data?.forEach(task => {
        if (tasksByDayMap[task.day]) {
          tasksByDayMap[task.day].push(task);
        }
      });

      setTasksByDay(tasksByDayMap);
    } catch (error) {
      console.error('Error loading tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const addTask = async (taskText) => {
    try {
      const newTask = {
        day: selectedDay,
        text: taskText,
        completed: false,
        user_id: user.id
      };

      const { data, error } = await supabase
        .from('tasks')
        .insert([newTask])
        .select()
        .single();

      if (error) throw error;

      setTasksByDay(prev => ({
        ...prev,
        [selectedDay]: [...prev[selectedDay], data]
      }));
    } catch (error) {
      console.error('Error adding task:', error);
      alert('Failed to add task. Please try again.');
    }
  };

  const toggleTask = async (taskId) => {
    try {
      let currentTask = null;
      let currentDay = '';
      
      for (const [day, tasks] of Object.entries(tasksByDay)) {
        const found = tasks.find(t => t.id === taskId);
        if (found) {
          currentTask = found;
          currentDay = day;
          break;
        }
      }

      if (!currentTask) return;

      const newCompleted = !currentTask.completed;

      const { error } = await supabase
        .from('tasks')
        .update({ 
          completed: newCompleted,
          updated_at: new Date().toISOString()
        })
        .eq('id', taskId)
        .eq('user_id', user.id);

      if (error) throw error;

      setTasksByDay(prev => ({
        ...prev,
        [currentDay]: prev[currentDay].map(task =>
          task.id === taskId ? { ...task, completed: newCompleted } : task
        )
      }));
    } catch (error) {
      console.error('Error toggling task:', error);
      alert('Failed to update task. Please try again.');
    }
  };

  const deleteTask = async (taskId) => {
    try {
      const { error } = await supabase
        .from('tasks')
        .delete()
        .eq('id', taskId)
        .eq('user_id', user.id);

      if (error) throw error;

      setTasksByDay(prev => {
        const newState = { ...prev };
        for (const day of days) {
          newState[day] = newState[day].filter(task => task.id !== taskId);
        }
        return newState;
      });
    } catch (error) {
      console.error('Error deleting task:', error);
      alert('Failed to delete task. Please try again.');
    }
  };

  const getTaskStats = (day) => {
    const tasks = tasksByDay[day] || [];
    return {
      total: tasks.length,
      completed: tasks.filter(t => t.completed).length
    };
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate('/auth');
  };

  if (loading) {
    return (
      <div className="app-container">
        <div className="loading-spinner">Loading your quests...</div>
      </div>
    );
  }

  return (
    <div className="app-container">
      {/* Header with Sign Out */}
      <div className="dashboard-header">
        <div className="dashboard-user-info">
          <span className="user-email">{user?.email}</span>
        </div>
        <button onClick={handleSignOut} className="signout-btn">
          <LogOut size={18} />
          Sign Out
        </button>
      </div>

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
          tasks={tasksByDay[selectedDay] || []}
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

export default DashboardPage;   