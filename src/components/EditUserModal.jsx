import { useEffect, useState } from 'react';

export default function EditUserModal({ show, user, onSave, onClose }) {
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');
    const [error, setError] = useState('');
    const [mounted, setMounted] = useState(false);
    const [active, setActive] = useState(false);

    // Cargar datos
    useEffect(() => {
        if (user) {
            setEmail(user.email);
            setName(user.name || '');
        }
    }, [user]);

    // Montaje + animación
    useEffect(() => {
        if (show) {
            setMounted(true);
            // siguiente tick → activar animación
            requestAnimationFrame(() => setActive(true));
        } else {
            setActive(false);
            // esperar a que termine el fade-out
            setTimeout(() => setMounted(false), 150);
        }
    }, [show]);

    // Cerrar con ESC
    useEffect(() => {
        function handleKey(e) {
            if (e.key === 'Escape') onClose();
        }
        if (show) document.addEventListener('keydown', handleKey);
        return () => document.removeEventListener('keydown', handleKey);
    }, [show, onClose]);

    if (!mounted) return null;

    async function handleSubmit(e) {
        e.preventDefault();
        setError('');

        try {
            await onSave(user.id, { email, name });
        } catch (err) {
            setError(err.error || 'Error actualizando usuario');
        }
    }

    return (
        <>
            <div
                className={`modal fade ${active ? 'show d-block' : ''}`}
                tabIndex="-1"
                onClick={onClose}
            >
                <div
                    className="modal-dialog"
                    onClick={e => e.stopPropagation()}
                >
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">Editar usuario</h5>
                            <button className="btn-close" onClick={onClose}></button>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className="modal-body">
                                {error && <div className="alert alert-danger">{error}</div>}

                                <div className="mb-3">
                                    <label className="form-label">Email</label>
                                    <input
                                        className="form-control"
                                        value={email}
                                        onChange={e => setEmail(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Nombre</label>
                                    <input
                                        className="form-control"
                                        value={name}
                                        onChange={e => setName(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={onClose}
                                >
                                    Cancelar
                                </button>
                                <button className="btn btn-primary">
                                    Guardar cambios
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            <div className={`modal-backdrop fade ${active ? 'show' : ''}`}></div>
        </>
    );
}
