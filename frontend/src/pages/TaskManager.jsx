import { useState, useEffect } from 'react';
import { taskService } from '../services/taskService';

export default function TaskManager() {
  const [tasks, setTasks]         = useState([]);
  const [form, setForm]           = useState({ title: '', description: '', priority: 'MEDIUM' });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading]     = useState(false);

  useEffect(() => { loadTasks(); }, []);

  const loadTasks = async () => {
    setLoading(true);
    const res = await taskService.getAll();
    if (res.success) setTasks(res.data);
    setLoading(false);
  };

  const handleSubmit = async () => {
    if (!form.title.trim()) return alert('El título es obligatorio');
    if (editingId) {
      await taskService.update(editingId, form);
    } else {
      await taskService.create(form);
    }
    setForm({ title: '', description: '', priority: 'MEDIUM' });
    setEditingId(null);
    loadTasks();
  };

  const handleEdit = (task) => {
    setForm({ title: task.title, description: task.description, priority: task.priority });
    setEditingId(task.id);
  };

  const handleDelete = async (id) => {
    if (!confirm('¿Eliminar esta tarea?')) return;
    await taskService.delete(id);
    loadTasks();
  };

  const priorityColor = {
    LOW:    'bg-green-100 text-green-800',
    MEDIUM: 'bg-yellow-100 text-yellow-800',
    HIGH:   'bg-red-100 text-red-800'
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Task Manager Pro</h1>

      <div className="bg-white rounded-xl shadow p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">
          {editingId ? '✏️ Editando tarea' : '➕ Nueva tarea'}
        </h2>

        <input
          className="w-full border rounded-lg p-2 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Título de la tarea"
          value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })}
        />

        <textarea
          className="w-full border rounded-lg p-2 mb-3"
          placeholder="Descripción (opcional)"
          rows={3}
          value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })}
        />

        <select
          className="w-full border rounded-lg p-2 mb-4"
          value={form.priority}
          onChange={e => setForm({ ...form, priority: e.target.value })}
        >
          <option value="LOW">🟢 Baja prioridad</option>
          <option value="MEDIUM">🟡 Media prioridad</option>
          <option value="HIGH">🔴 Alta prioridad</option>
        </select>

        <div className="flex gap-2">
          <button
            onClick={handleSubmit}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            {editingId ? 'Actualizar' : 'Crear tarea'}
          </button>
          {editingId && (
            <button
              onClick={() => { setEditingId(null); setForm({ title: '', description: '', priority: 'MEDIUM' }); }}
              className="bg-gray-200 px-6 py-2 rounded-lg hover:bg-gray-300 transition"
            >
              Cancelar
            </button>
          )}
        </div>
      </div>

      {loading ? (
        <p className="text-center text-gray-500">Cargando tareas...</p>
      ) : tasks.length === 0 ? (
        <p className="text-center text-gray-400">No hay tareas. ¡Crea la primera!</p>
      ) : (
        <div className="space-y-3">
          {tasks.map(task => (
            <div key={task.id} className="bg-white rounded-xl shadow p-4 flex justify-between items-start">
              <div>
                <h3 className="font-semibold text-gray-800">{task.title}</h3>
                {task.description && <p className="text-sm text-gray-500 mt-1">{task.description}</p>}
                <span className={`text-xs px-2 py-1 rounded-full mt-2 inline-block font-medium ${priorityColor[task.priority]}`}>
                  {task.priority}
                </span>
              </div>
              <div className="flex gap-2 ml-4">
                <button onClick={() => handleEdit(task)} className="text-blue-600 hover:underline text-sm">Editar</button>
                <button onClick={() => handleDelete(task.id)} className="text-red-500 hover:underline text-sm">Eliminar</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}