# GraphQL Query Example

Prueba estas consultas en Apollo Sandbox para interactuar con tu API GraphQL.

## Crear un producto
```graphql
mutation {
  createProduct(input: {
    name: "Ratón inalámbrico",
    description: "Ratón ergonómico con bluetooth",
    price: 25.99,
    inStock: true
  }) {
    id
    name
    price
  }
}
```

## Borrar un producto
```graphql
mutation {
  removeProduct(id: "1")
}
```

## Actualizar un producto
```graphql
mutation {
  updateProduct(id: "1", input: {
    price: 29.99,
    inStock: false
  }) {
    id
    name
    price
    inStock
  }
}
```

## Obtener un producto por ID
```graphql
query {
  product(id: "1") {
    id
    name
    description
    price
    inStock
  }
}
```

## Obtener todos los productos
```graphql
query {
  products {
    id
    name
    description
    price
    inStock
  }
}
```

## Buscar productos por nombre
```graphql
query {
  productsByName(name: "Laptop") {
    id
    name
    description
    price
    inStock
  }
}
```

### Instrucciones
1. Abre Apollo Sandbox en `http://localhost:3000/graphql`.
2. Copia y pega cualquiera de las consultas anteriores en el editor de consultas.
3. Haz clic en el botón de **Play** (el triángulo) para ejecutar la consulta.
4. Observa la respuesta en el panel derecho.