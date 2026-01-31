const pagination = ({ data, items, page }) => {
  const pageInt = Number(page); // Convertir el string en numero
  const itemsInt = Number(items); // Convertir el string en numero

  // Validar que page y items sean números positivos
  if (isNaN(pageInt) || pageInt < 1) {
    throw new Error('El parámetro "page" debe ser un número entero positivo.');
  }
  if (isNaN(itemsInt) || itemsInt < 1) {
    throw new Error('El parámetro "items" debe ser un número entero positivo.');
  }

  const startIndex = (pageInt - 1) * itemsInt; // Obtener el indice inicial
  const endIndex = pageInt * itemsInt; // Obtener el indice final

  const results = {}; // Crear un objeto vacio

  if (endIndex < data.length) { // Si el indice final es menor a la cantidad de registros
    results.next = { // Crear un objeto next. Next es para saber si hay mas registros en la siguiente pagina
      page: pageInt + 1, // Asignar el valor de la pagina actual + 1
      items: itemsInt // Asignar el valor de items
    };
  }

  if (startIndex > 0) { // Si el indice inicial es mayor a 0
    results.previous = { // Crear un objeto previous
      page: pageInt - 1, // Asignar el valor de la pagina actual - 1
      items: itemsInt // Asignar el valor de items
    };
  }

  results.results = data.slice(startIndex, endIndex); // Crear un objeto results y asignar el valor de data.slice(startIndex, endIndex)
  return results; // Retornar el objeto results
};

export default pagination; // Exportar la funcion pagination