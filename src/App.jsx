import { useEffect, useState } from 'react';
import UserList from './components/UsersList';
import EditUserModal from './components/EditUserModal';
import UserForm from './components/UsersForm';
import Toast from './components/Toast';
import { getUsers, updateUser, deleteUser, createUser } from './services/usersApi';

function App() {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [search, setSearch] = useState('');
  const [toast, setToast] = useState(null);


  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    const data = await getUsers();
    setUsers(data);
  }

  async function handleCreate(user) {
    try {
      const newUser = await createUser(user);
      setUsers([...users, newUser]);
      showToast('Usuario creado correctamente');
    } catch (err) {
      showToast(err.error || 'Error creando usuario', 'error');
      throw err;
    }
  }


  async function handleUpdate(id, data) {
    try {
      const updated = await updateUser(id, data);
      setUsers(users.map(u => (u.id === id ? updated : u)));
      setEditingUser(null);
      showToast('Usuario actualizado');
    } catch (err) {
      showToast('Error actualizando usuario', 'error');
      throw err;
    }
  }


  async function handleDelete(id) {
    try {
      await deleteUser(id);
      setUsers(users.filter(u => u.id !== id));
      showToast('Usuario eliminado');
    } catch {
      showToast('Error eliminando usuario', 'error');
    }
  }

  function showToast(message, type = 'success') {
    setToast({ message, type });
  }


  const filteredUsers = users.filter(u => {
    const text = search.toLowerCase();
    return (
      u.email.toLowerCase().includes(text) ||
      (u.name && u.name.toLowerCase().includes(text))
    );
  });


  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Gestión de usuarios</h1>

      <UserForm
        onCreate={handleCreate}
      />

      <div className="mb-3">
        <input
          className="form-control"
          placeholder="Buscar por email o nombre..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>


      <UserList
        users={filteredUsers}
        onEdit={setEditingUser}
        onDelete={handleDelete}
      />

      <EditUserModal
        show={!!editingUser}
        user={editingUser}
        onSave={handleUpdate}
        onClose={() => setEditingUser(null)}
      />

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}

export default App;
