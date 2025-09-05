function Blog() {
  return (
    <section className="container mx-auto px-6 py-12">
      <h2 className="text-2xl font-bold mb-4">Blog</h2>
      <p className="text-gray-700 mb-6">
        Aquí encontrarás artículos, consejos y noticias relacionadas con el
        uso del hule en la construcción y las mejores prácticas del sector.
      </p>
      <div className="space-y-4">
        <article className="p-4 border rounded-md shadow-sm">
          <h3 className="font-bold text-lg mb-2">Beneficios del hule en infraestructura</h3>
          <p className="text-gray-600">El hule ofrece resistencia, flexibilidad y durabilidad en aplicaciones de gran escala.</p>
        </article>
        <article className="p-4 border rounded-md shadow-sm">
          <h3 className="font-bold text-lg mb-2">Cómo elegir el aislante acústico ideal</h3>
          <p className="text-gray-600">Guía práctica para seleccionar el producto adecuado según el tipo de construcción.</p>
        </article>
      </div>
    </section>
  );
}

export default Blog;
