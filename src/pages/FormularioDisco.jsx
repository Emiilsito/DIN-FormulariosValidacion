import { useState } from "react";

export default function FormularioDisco() {
  const [formData, setFormData] = useState({
    nombre: "",
    grupo: "",
    ano: "",
    tipo: "",
    localizacion: "",
    prestado: false,
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: type === "checkbox" ? checked : value,
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.nombre || formData.nombre.length < 5) {
      newErrors.nombre = "Debe tener al menos 5 caracteres";
    }

    if (!formData.grupo || formData.grupo.length < 5) {
      newErrors.grupo = "Debe tener al menos 5 caracteres";
    }

    if (!/^\d{4}$/.test(formData.ano)) {
      newErrors.ano = "Debe ser un año de 4 dígitos";
    }

    if (!formData.tipo) {
      newErrors.tipo = "Seleccione un tipo de música";
    }

    if (!/^ES-\d{3}[A-Z]{2}$/.test(formData.localizacion)) {
      newErrors.localizacion = "Formato válido: ES-001AA";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log("Disco guardado:", formData);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-2">
          Formulario de Discos
        </h2>

        {/* Nombre */}
        <div className="mb-4">
          <label htmlFor="nombre" className="block font-medium">Nombre del disco:</label>
          <input
            id="nombre"
            type="text"
            value={formData.nombre}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
          {errors.nombre && <p className="text-red-500 text-sm">{errors.nombre}</p>}
        </div>

        {/* Grupo */}
        <div className="mb-4">
          <label htmlFor="grupo" className="block font-medium">Grupo o intérprete:</label>
          <input
            id="grupo"
            type="text"
            value={formData.grupo}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
          {errors.grupo && <p className="text-red-500 text-sm">{errors.grupo}</p>}
        </div>

        {/* Año */}
        <div className="mb-4">
          <label htmlFor="ano" className="block font-medium">Año de publicación:</label>
          <input
            id="ano"
            type="text"
            value={formData.ano}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
          {errors.ano && <p className="text-red-500 text-sm">{errors.ano}</p>}
        </div>

        {/* Tipo */}
        <div className="mb-4">
          <label htmlFor="tipo" className="block font-medium">Tipo de música:</label>
          <select
            id="tipo"
            value={formData.tipo}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          >
            <option value="">-- Selecciona --</option>
            <option value="rock">Rock</option>
            <option value="progressive">Progressive</option>
            <option value="punk">Punk</option>
            <option value="trash">Trash</option>
          </select>
          {errors.tipo && <p className="text-red-500 text-sm">{errors.tipo}</p>}
        </div>

        {/* Localización */}
        <div className="mb-4">
          <label htmlFor="localizacion" className="block font-medium">Localización:</label>
          <input
            id="localizacion"
            type="text"
            placeholder="ES-001AA"
            value={formData.localizacion}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
          {errors.localizacion && (
            <p className="text-red-500 text-sm">{errors.localizacion}</p>
          )}
        </div>

        {/* Prestado */}
        <div className="mb-4 flex items-center gap-2">
          <label htmlFor="prestado" className="font-medium">Prestado:</label>
          <input
            id="prestado"
            type="checkbox"
            checked={formData.prestado}
            onChange={handleChange}
          />
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700"
        >
          Guardar
        </button>
      </form>
    </div>
  );
}
