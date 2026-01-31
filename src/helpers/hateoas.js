export const HATEOAS = async (entity, data) => {
  const results = data.map((item) => {
    return {
      nombre: item.nombre,
      categoria: item.categoria,
      metal: item.metal,
      precio: item.precio,
      stock: item.stock,
      links: [
        {
          href: `http://localhost:3000/api/${entity}/${item.id}`,
          rel: 'self'
        }
      ]
    };
  }).slice(0, 4);
  const total = data.length;

  const dataWithHateoas = {
    total,
    results
  };
  return dataWithHateoas;
};


