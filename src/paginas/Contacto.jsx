function Contacto() {
  return (
    <section className="container mx-auto px-6 py-12">
      <h2 className="text-2xl font-bold mb-4">Contacto</h2>
      <p className="text-gray-700 mb-6">
        Si deseas más información sobre nuestros productos o solicitar una
        cotización, completa el formulario o comunícate con nosotros.
      </p>
      <form className="space-y-4 max-w-lg mx-auto">
        <input
          type="text"
          placeholder="Nombre"
          className="w-full p-2 border rounded-md"
        />
        <input
          type="email"
          placeholder="Correo electrónico"
          className="w-full p-2 border rounded-md"
        />
        <textarea
          placeholder="Mensaje"
          className="w-full p-2 border rounded-md"
          rows="4"
        />
        <button className="bg-blue-900 text-white px-4 py-2 rounded-md hover:bg-blue-700">
          Enviar
        </button>
      </form>
    </section>
  );
}

export default Contacto;
