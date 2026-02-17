import { Trash2, Edit } from 'lucide-react';
import clsx from 'clsx';

const TaskCard = ({ task, onEdit, onDelete }) => {
  const priorityColors = {
    low: 'bg-green-100 text-green-800',
    medium: 'bg-yellow-100 text-yellow-800',
    high: 'bg-red-100 text-red-800'
  };

  const statusColors = {
    todo: 'bg-gray-100 text-gray-800',
    'in-progress': 'bg-blue-100 text-blue-800',
    done: 'bg-purple-100 text-purple-800'
  };

  return (
    <div className="bg-white overflow-hidden shadow rounded-lg mb-4">
      <div className="px-4 py-5 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg leading-6 font-medium text-gray-900 truncate w-3/4">
            {task.title}
          </h3>
          <div className="flex space-x-2">
            <button
              onClick={() => onEdit(task)}
              className="text-indigo-600 hover:text-indigo-900"
            >
              <Edit className="h-5 w-5" />
            </button>
            <button
              onClick={() => onDelete(task._id)}
              className="text-red-600 hover:text-red-900"
            >
              <Trash2 className="h-5 w-5" />
            </button>
          </div>
        </div>
        <p className="mt-1 max-w-2xl text-sm text-gray-500 mb-4 whitespace-pre-wrap">
          {task.description}
        </p>
        <div className="flex space-x-2">
          <span
            className={clsx(
              'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
              statusColors[task.status]
            )}
          >
            {task.status.replace('-', ' ')}
          </span>
          <span
            className={clsx(
              'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
              priorityColors[task.priority]
            )}
          >
            {task.priority}
          </span>
        </div>
        <div className="mt-4 text-xs text-gray-400">
          Created: {new Date(task.createdAt).toLocaleDateString()}
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
