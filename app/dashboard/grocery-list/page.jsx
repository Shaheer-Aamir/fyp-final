"use client";

import { useState, useEffect } from "react";
import { 
  ShoppingCart, 
  Plus, 
  Check, 
  Trash2, 
  Edit2, 
  Save,
  X,
  Filter,
  Search
} from "lucide-react";

export default function GroceryListPage() {
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");
  const [filter, setFilter] = useState("all"); // all, completed, pending
  const [searchTerm, setSearchTerm] = useState("");

  // Load items from localStorage on component mount
  useEffect(() => {
    const savedItems = localStorage.getItem("groceryList");
    if (savedItems) {
      try {
        setItems(JSON.parse(savedItems));
      } catch (error) {
        console.error("Error loading grocery list:", error);
      }
    }
  }, []);

  // Save items to localStorage whenever items change
  useEffect(() => {
    localStorage.setItem("groceryList", JSON.stringify(items));
  }, [items]);

  const addItem = () => {
    if (newItem.trim()) {
      const newItemObj = {
        id: Date.now(),
        text: newItem.trim(),
        completed: false,
        createdAt: new Date().toISOString()
      };
      setItems([...items, newItemObj]);
      setNewItem("");
    }
  };

  const toggleItem = (id) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const deleteItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  const startEditing = (id, text) => {
    setEditingId(id);
    setEditingText(text);
  };

  const saveEdit = () => {
    if (editingText.trim()) {
      setItems(items.map(item =>
        item.id === editingId ? { ...item, text: editingText.trim() } : item
      ));
      setEditingId(null);
      setEditingText("");
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingText("");
  };

  const clearCompleted = () => {
    setItems(items.filter(item => !item.completed));
  };

  // Filter and search items
  const filteredItems = items.filter(item => {
    const matchesFilter = filter === "all" || 
      (filter === "completed" && item.completed) ||
      (filter === "pending" && !item.completed);
    
    const matchesSearch = item.text.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesFilter && matchesSearch;
  });

  const completedCount = items.filter(item => item.completed).length;
  const totalCount = items.length;

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
              <ShoppingCart className="w-8 h-8 mr-3 text-theme-accent" />
              Grocery List
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              {completedCount} of {totalCount} items completed
            </p>
          </div>
          {completedCount > 0 && (
            <button
              onClick={clearCompleted}
              className="bg-red-100 hover:bg-red-200 dark:bg-red-900/20 dark:hover:bg-red-900/40 text-red-600 dark:text-red-400 px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Clear Completed
            </button>
          )}
        </div>

        {/* Add Item Form */}
        <div className="flex space-x-2 mb-6">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Add a new item..."
              value={newItem}
              onChange={(e) => setNewItem(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && addItem()}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-theme-secondary text-gray-900 dark:text-white focus:ring-2 focus:ring-theme-accent focus:border-transparent"
            />
          </div>
          <button
            onClick={addItem}
            className="bg-theme-accent hover:bg-yellow-600 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add Item
          </button>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search items..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-theme-secondary text-gray-900 dark:text-white focus:ring-2 focus:ring-theme-accent focus:border-transparent"
              />
            </div>
          </div>

          <div className="flex space-x-2">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-theme-secondary text-gray-900 dark:text-white focus:ring-2 focus:ring-theme-accent"
            >
              <option value="all">All Items</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      {totalCount > 0 && (
        <div className="mb-6">
          <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
            <span>Progress</span>
            <span>{Math.round((completedCount / totalCount) * 100)}%</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div
              className="bg-theme-accent h-2 rounded-full transition-all duration-300"
              style={{ width: `${(completedCount / totalCount) * 100}%` }}
            ></div>
          </div>
        </div>
      )}

      {/* Items List */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-12">
          <ShoppingCart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            {searchTerm || filter !== "all" ? "No items found" : "Your grocery list is empty"}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            {searchTerm || filter !== "all" 
              ? "Try adjusting your search or filter criteria"
              : "Start by adding some items to your grocery list"
            }
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {filteredItems.map(item => (
            <div
              key={item.id}
              className={`bg-white dark:bg-theme-secondary rounded-lg shadow-md hover:shadow-lg transition-all duration-200 p-4 ${
                item.completed ? "opacity-75" : ""
              }`}
            >
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => toggleItem(item.id)}
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors duration-200 ${
                    item.completed
                      ? "bg-theme-accent border-theme-accent text-white"
                      : "border-gray-300 dark:border-gray-600 hover:border-theme-accent"
                  }`}
                >
                  {item.completed && <Check className="w-4 h-4" />}
                </button>

                <div className="flex-1 min-w-0">
                  {editingId === item.id ? (
                    <div className="flex items-center space-x-2">
                      <input
                        type="text"
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && saveEdit()}
                        className="flex-1 px-3 py-1 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-theme-dark text-gray-900 dark:text-white focus:ring-2 focus:ring-theme-accent"
                        autoFocus
                      />
                      <button
                        onClick={saveEdit}
                        className="p-1 text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300"
                      >
                        <Save className="w-4 h-4" />
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <p
                      className={`text-gray-900 dark:text-white ${
                        item.completed ? "line-through text-gray-500 dark:text-gray-400" : ""
                      }`}
                    >
                      {item.text}
                    </p>
                  )}
                </div>

                {editingId !== item.id && (
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => startEditing(item.id, item.text)}
                      className="p-2 text-gray-400 hover:text-theme-accent dark:hover:text-yellow-400 transition-colors duration-200"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteItem(item.id)}
                      className="p-2 text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors duration-200"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Stats */}
      {totalCount > 0 && (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white dark:bg-theme-secondary rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{totalCount}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Total Items</div>
          </div>
          <div className="bg-white dark:bg-theme-secondary rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">{completedCount}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Completed</div>
          </div>
          <div className="bg-white dark:bg-theme-secondary rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">{totalCount - completedCount}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Remaining</div>
          </div>
        </div>
      )}
    </div>
  );
}