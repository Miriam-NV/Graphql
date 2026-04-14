mutation {
  p1: createProduct(input: {
    name: "Teclado RGB",
    description: "Teclado mecánico con luces",
    price: 49.99,
    inStock: true
  }) { id name }
  p2: createProduct(input: {
    name: "Ratón inalámbrico",
    description: "Ratón ergonómico bluetooth",
    price: 19.99,
    inStock: true
  }) { id name }
  p3: createProduct(input: {
    name: "Monitor 4K",
    description: "Monitor 27 pulgadas UHD",
    price: 299.99,
    inStock: false
  }) { id name }
  p4: createProduct(input: {
    name: "Auriculares BT",
    description: "Auriculares bluetooth con micro",
    price: 39.99,
    inStock: true
  }) { id name }
  p5: createProduct(input: {
    name: "Alfombrilla XXL",
    description: "Alfombrilla grande para escritorio",
    price: 14.99,
    inStock: true
  }) { id name }
}