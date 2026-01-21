import { useEffect, useState } from 'react';

export default function UserForm({ onCreate }) {
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');
    const [error, setError] = useState('');



    function resetForm() {
        setEmail('');
        setName('');
        setError('');
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError('');

        try {

            console.error({ email, name });
            console.log ( 'Oncreate per dieu', onCreate);
            await onCreate({ email, name });
            resetForm();

        } catch (err) {
            setError(err.error || 'Error guardando usuario');
        }
    }

    return (
        <div className="card p-3 mb-4">
            <h5>Nuevo usuario</h5>

            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleSubmit}>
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

                <div className="d-flex gap-2">
                    <button type="submit" className="btn btn-primary">
                        Crear
                    </button>

                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={resetForm}
                    >
                        Cancelar
                    </button>

                </div>
            </form>
        </div>
    );
}
