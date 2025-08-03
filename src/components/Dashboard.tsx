import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckSquare, Plus, LogOut, Check } from 'lucide-react';

const Dashboard = () => {
  const [newTask, setNewTask] = useState('');
  
  // Fake tasks as requested
  const tasks = [
    { id: 1, text: 'Finish homework', completed: false },
    { id: 2, text: 'Call John', completed: false },
    { id: 3, text: 'Buy groceries', completed: true }
  ];

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    // Does nothing for now as requested
    setNewTask('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center">
            <CheckSquare className="w-8 h-8 text-blue-600 mr-3" />
            <h1 className="text-3xl font-bold text-gray-900">Your Tasks</h1>
          </div>
          <Link
            to="/"
            className="flex items-center bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded-lg transition duration-200"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Tasks List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Task List</h2>
              
              <div className="space-y-4">
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    className={`flex items-center p-4 rounded-lg border transition duration-200 ${
                      task.completed
                        ? 'bg-green-50 border-green-200'
                        : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    <div
                      className={`flex items-center justify-center w-6 h-6 rounded-full border-2 mr-4 ${
                        task.completed
                          ? 'bg-green-500 border-green-500 text-white'
                          : 'border-gray-300'
                      }`}
                    >
                      {task.completed && <Check className="w-4 h-4" />}
                    </div>
                    <span
                      className={`text-lg ${
                        task.completed
                          ? 'text-green-700 line-through'
                          : 'text-gray-900'
                      }`}
                    >
                      {task.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Add Task Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Add New Task</h2>
              
              <form onSubmit={handleAddTask} className="space-y-4">
                <div>
                  <label htmlFor="newTask" className="block text-sm font-medium text-gray-700 mb-2">
                    Task Description
                  </label>
                  <input
                    type="text"
                    id="newTask"
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your task..."
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 flex items-center justify-center"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Add
                </button>
              </form>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-700">
                  <strong>Note:</strong> The add button doesn't function yet. This is just the interface design.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">3</div>
            <div className="text-gray-600">Total Tasks</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">1</div>
            <div className="text-gray-600">Completed</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">2</div>
            <div className="text-gray-600">Pending</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;