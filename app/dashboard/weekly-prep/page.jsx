"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Clock, 
  Calendar, 
  CheckCircle, 
  Circle, 
  Plus, 
  Edit2, 
  Trash2, 
  Save,
  X,
  ChefHat,
  ShoppingCart,
  Timer
} from "lucide-react";

const daysOfWeek = [
  "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
];

const mockPrepTasks = [
  {
    id: 1,
    title: "Chop vegetables for the week",
    description: "Onions, carrots, celery, bell peppers",
    estimatedTime: "30 mins",
    priority: "high",
    completed: false,
    day: "Sunday",
    category: "Vegetables"
  },
  {
    id: 2,
    title: "Prepare protein marinades",
    description: "Chicken, fish, and tofu marinades",
    estimatedTime: "20 mins",
    priority: "medium",
    completed: true,
    day: "Sunday",
    category: "Proteins"
  },
  {
    id: 3,
    title: "Cook grains in bulk",
    description: "Rice, quinoa, and pasta for the week",
    estimatedTime: "45 mins",
    priority: "high",
    completed: false,
    day: "Sunday",
    category: "Grains"
  },
  {
    id: 4,
    title: "Prepare salad dressings",
    description: "3 different dressings for variety",
    estimatedTime: "15 mins",
    priority: "low",
    completed: false,
    day: "Monday",
    category: "Condiments"
  },
  {
    id: 5,
    title: "Wash and prep greens",
    description: "Lettuce, spinach, kale for salads",
    estimatedTime: "10 mins",
    priority: "medium",
    completed: true,
    day: "Monday",
    category: "Vegetables"
  }
];

export default function WeeklyPrepPage() {
  const [tasks, setTasks] = useState(mockPrepTasks);
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    estimatedTime: "",
    priority: "medium",
    day: "Sunday",
    category: ""
  });
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [filterDay, setFilterDay] = useState("All");
  const [filterPriority, setFilterPriority] = useState("All");

  // Load tasks from localStorage on component mount
  useEffect(() => {
    const savedTasks = localStorage.getItem("weeklyPrepTasks");
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch (error) {
        console.error("Error loading prep tasks:", error);
      }
    }
  }, []);

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem("weeklyPrepTasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (newTask.title.trim()) {
      const task = {
        id: Date.now(),
        ...newTask,
        completed: false
      };
      setTasks([...tasks, task]);
      setNewTask({
        title: "",
        description: "",
        estimatedTime: "",
        priority: "medium",
        day: "Sunday",
        category: ""
      });
      setShowAddForm(false);
    }
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const startEditing = (id) => {
    setEditingId(id);
  };

  const saveEdit = (id, updatedTask) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, ...updatedTask } : task
    ));
    setEditingId(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  // Filter tasks
  const filteredTasks = tasks.filter(task => {
    const matchesDay = filterDay === "All" || task.day === filterDay;
    const matchesPriority = filterPriority === "All" || task.priority === filterPriority;
    return matchesDay && matchesPriority;
  });

  const completedTasks = tasks.filter(task => task.completed).length;
  const totalTasks = tasks.length;
  const totalTime = tasks.reduce((acc, task) => {
    const time = parseInt(task.estimatedTime) || 0;
    return acc + time;
  }, 0);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400";
      case "medium":
        return "text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400";
      case "low":
        return "text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400";
      default:
        return "text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400";
    }
  };

  const TaskCard = ({ task }) => (
    <div className={`bg-white dark:bg-theme-secondary rounded-lg shadow-md hover:shadow-lg transition-all duration-200 p-4 ${
      task.completed ? "opacity-75" : ""
    }`}>
      <div className="flex items-start space-x-3">
        <button
          onClick={() => toggleTask(task.id)}
          className={`mt-1 ${
            task.completed
              ? "text-theme-accent"
              : "text-gray-400 hover:text-theme-accent"
          }`}
        >
          {task.completed ? (
            <CheckCircle className="w-6 h-6" />
          ) : (
            <Circle className="w-6 h-6" />
          )}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-2">
            <h3 className={`text-lg font-semibold ${
              task.completed ? "line-through text-gray-500 dark:text-gray-400" : "text-gray-900 dark:text-white"
            }`}>
              {task.title}
            </h3>
            <div className="flex items-center space-x-2">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
                {task.priority}
              </span>
              <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded text-xs">
                {task.day}
              </span>
            </div>
          </div>

          {task.description && (
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">
              {task.description}
            </p>
          )}

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
              <div className="flex items-center">
                <Timer className="w-4 h-4 mr-1" />
                {task.estimatedTime}
              </div>
              <div className="flex items-center">
                <ChefHat className="w-4 h-4 mr-1" />
                {task.category}
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => startEditing(task.id)}
                className="p-1 text-gray-400 hover:text-theme-accent transition-colors duration-200"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => deleteTask(task.id)}
                className="p-1 text-gray-400 hover:text-red-500 transition-colors duration-200"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
              <Clock className="w-8 h-8 mr-3 text-theme-accent" />
              Weekly Prep
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Plan and organize your weekly meal preparation
            </p>
          </div>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-theme-accent hover:bg-yellow-600 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add Task
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
          <div className="bg-white dark:bg-theme-secondary rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{totalTasks}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Total Tasks</div>
          </div>
          <div className="bg-white dark:bg-theme-secondary rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">{completedTasks}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Completed</div>
          </div>
          <div className="bg-white dark:bg-theme-secondary rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">{totalTasks - completedTasks}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Remaining</div>
          </div>
          <div className="bg-white dark:bg-theme-secondary rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{totalTime}m</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Total Time</div>
          </div>
        </div>

        {/* Progress Bar */}
        {totalTasks > 0 && (
          <div className="mb-6">
            <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
              <span>Progress</span>
              <span>{Math.round((completedTasks / totalTasks) * 100)}%</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className="bg-theme-accent h-2 rounded-full transition-all duration-300"
                style={{ width: `${(completedTasks / totalTasks) * 100}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Add Task Form */}
        {showAddForm && (
          <div className="bg-white dark:bg-theme-secondary rounded-lg p-6 mb-6 shadow-md">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Add New Prep Task</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Task Title
                </label>
                <input
                  type="text"
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-theme-dark text-gray-900 dark:text-white focus:ring-2 focus:ring-theme-accent"
                  placeholder="e.g., Chop vegetables"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Estimated Time
                </label>
                <input
                  type="text"
                  value={newTask.estimatedTime}
                  onChange={(e) => setNewTask({ ...newTask, estimatedTime: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-theme-dark text-gray-900 dark:text-white focus:ring-2 focus:ring-theme-accent"
                  placeholder="e.g., 30 mins"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Day
                </label>
                <select
                  value={newTask.day}
                  onChange={(e) => setNewTask({ ...newTask, day: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-theme-dark text-gray-900 dark:text-white focus:ring-2 focus:ring-theme-accent"
                >
                  {daysOfWeek.map(day => (
                    <option key={day} value={day}>{day}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Priority
                </label>
                <select
                  value={newTask.priority}
                  onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-theme-dark text-gray-900 dark:text-white focus:ring-2 focus:ring-theme-accent"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Description
                </label>
                <textarea
                  value={newTask.description}
                  onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-theme-dark text-gray-900 dark:text-white focus:ring-2 focus:ring-theme-accent"
                  rows={3}
                  placeholder="Additional details about the task..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Category
                </label>
                <input
                  type="text"
                  value={newTask.category}
                  onChange={(e) => setNewTask({ ...newTask, category: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-theme-dark text-gray-900 dark:text-white focus:ring-2 focus:ring-theme-accent"
                  placeholder="e.g., Vegetables, Proteins"
                />
              </div>
            </div>
            <div className="flex justify-end space-x-3 mt-4">
              <button
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors duration-200"
              >
                Cancel
              </button>
              <button
                onClick={addTask}
                className="bg-theme-accent hover:bg-yellow-600 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200"
              >
                Add Task
              </button>
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="flex flex-wrap items-center space-x-4 mb-6">
          <select
            value={filterDay}
            onChange={(e) => setFilterDay(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-theme-secondary text-gray-900 dark:text-white focus:ring-2 focus:ring-theme-accent"
          >
            <option value="All">All Days</option>
            {daysOfWeek.map(day => (
              <option key={day} value={day}>{day}</option>
            ))}
          </select>

          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-theme-secondary text-gray-900 dark:text-white focus:ring-2 focus:ring-theme-accent"
          >
            <option value="All">All Priorities</option>
            <option value="high">High Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="low">Low Priority</option>
          </select>
        </div>
      </div>

      {/* Tasks List */}
      {filteredTasks.length === 0 ? (
        <div className="text-center py-12">
          <Clock className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            No prep tasks found
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Start by adding some meal prep tasks for the week
          </p>
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-theme-accent hover:bg-yellow-600 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200"
          >
            Add Your First Task
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredTasks.map(task => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      )}
    </div>
  );
}

