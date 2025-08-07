// src/pages/Dashboard.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, db } from '../firebase';
import { signOut, onAuthStateChanged } from 'firebase/auth';
import { collection, addDoc } from 'firebase/firestore';
import { getAnalytics, isSupported } from "firebase/analytics";

const Dashboard = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    imagen: '',
    precio: '',
    descripcion: ''
  });
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        navigate('/login'); // Redirect if not authenticated
      }
      setLoading(false);
    }, (error) => {
      console.error('Auth error:', error);
      setLoading(false);
      navigate('/login');
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      alert('Usuario no autenticado. Por favor, inicia sesión nuevamente.');
      navigate('/login');
      return;
    }
    try {
      await addDoc(collection(db, 'maquetas'), {
        nombre: formData.nombre.trim(),
        imagen: formData.imagen.trim(),
        precio: parseFloat(formData.precio) || 0,
        descripcion: formData.descripcion.trim(),
        createdAt: new Date(),
        userId: user.uid
      });
      console.log('Maqueta creada:', formData);
      setFormData({
        nombre: '',
        imagen: '',
        precio: '',
        descripcion: ''
      });
      alert('Maqueta guardada con éxito');
    } catch (error) {
      console.error('Error al guardar la maqueta:', error);
      alert(`Error al guardar la maqueta: ${error.message}`);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/login');
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
      alert('Error al cerrar sesión');
    }
  };

  if (loading) {
    return <div>Cargando...</div>;
  }

  return (
    <div>
      <section className="header_projects">
        <p>Bienvenido - {user?.email || 'Usuario'}</p>
        <div className="header-actions">
          <button className="theme-toggle">🌙</button>
          <button className="logout-btn" onClick={handleLogout}>Salir</button>
        </div>
      </section>

      <section className="container_projects">
        <section className="form-section">
          <h4>Crear</h4>
          <p>Módulo para crear maquetas</p>

          <form className="route-form" onSubmit={handleSubmit}>
            <label>Nombre:</label>
            <input
              type="text"
              placeholder="nombre de la maqueta"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
            />

            <label>Imagen:</label>
            <input
              type="url"
              placeholder="url de imagen de la maqueta"
              name="imagen"
              value={formData.imagen}
              onChange={handleChange}
            />

            <label>Precio:</label>
            <input
              type="number"
              placeholder="precio de la maqueta"
              name="precio"
              value={formData.precio}
              onChange={handleChange}
            />

            <label>Descripción:</label>
            <textarea
              placeholder="descripción de la maqueta"
              name="descripcion"
              value={formData.descripcion}
              onChange={handleChange}
            />

            <input className="btn" type="submit" value="Enviar" />
          </form>
        </section>

        <section className="routes-section">
          <h4>Listar</h4>
          <div className="no-routes">No existen registros...</div>
          <p>Módulo para listar maquetas</p>
        </section>
      </section>
    </div>
  );
};

export default Dashboard;