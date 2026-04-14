# Configuración y Uso de GraphQL en el Backend

Este documento describe cómo configurar y usar GraphQL en el backend utilizando **NestJS** y **Apollo Server**.

---

## **1. Configuración de GraphQL en el Backend**

### **a. Instalación de dependencias**
Para usar GraphQL con NestJS, instala las siguientes dependencias:

```bash
npm install @nestjs/graphql @nestjs/apollo @apollo/server graphql
```

### **b. Configuración del módulo GraphQL**
En el archivo `app.module.ts`, importa y configura el módulo de GraphQL:

```typescript
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      sortSchema: true,
      csrfPrevention: false,
      introspection: true,
    }),
    // Otros módulos...
  ],
})
export class AppModule {}
```

- **`autoSchemaFile`**: Genera automáticamente el esquema GraphQL en el archivo `schema.gql`.
- **`csrfPrevention`**: Desactiva la protección CSRF para facilitar pruebas locales.
- **`introspection`**: Habilita la introspección para usar herramientas como Apollo Sandbox.

---

## **2. Uso de GraphQL en el Backend**

### **a. Definir un Modelo**
Crea un modelo para representar los datos. Por ejemplo, un producto:

```typescript
import { Field, Float, ID, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class Product {
  @Field(() => ID)
  id: string;

  @Field()
  name: string;

  @Field()
  description: string;

  @Field(() => Float)
  price: number;

  @Field()
  inStock: boolean;
}
```

### **b. Crear un Servicio**
El servicio contiene la lógica de negocio. Por ejemplo, para manejar productos:

```typescript
import { Injectable, NotFoundException } from '@nestjs/common';
import { Product } from './product.model';
import { CreateProductInput, UpdateProductInput } from './product.input';

@Injectable()
export class ProductsService {
  private products: Product[] = [];

  constructor() {
    this.products = [
      {
        id: '1',
        name: 'Laptop Pro',
        description: 'Portátil de alto rendimiento',
        price: 1299.99,
        inStock: true,
      },
      {
        id: '2',
        name: 'Auriculares BT',
        description: 'Auriculares inalámbricos con cancelación de ruido',
        price: 199.99,
        inStock: true,
      },
    ];
  }

  findAll(name?: string): Product[] {
    if (name) {
      return this.products.filter((product) =>
        product.name.toLowerCase().includes(name.toLowerCase()),
      );
    }
    return this.products;
  }

  findOne(id: string): Product {
    const product = this.products.find((p) => p.id === id);
    if (!product) {
      throw new NotFoundException(`Producto con id ${id} no encontrado`);
    }
    return product;
  }

  create(input: CreateProductInput): Product {
    const product: Product = {
      id: String(this.products.length + 1),
      ...input,
    };
    this.products.push(product);
    return product;
  }
}
```

### **c. Crear un Resolver**
El resolver conecta las queries y mutations con el servicio:

```typescript
import { Args, ID, Mutation, Query, Resolver } from '@nestjs/graphql';
import { Product } from './product.model';
import { ProductsService } from './products.service';
import { CreateProductInput } from './product.input';

@Resolver(() => Product)
export class ProductsResolver {
  constructor(private readonly productsService: ProductsService) {}

  @Query(() => [Product], { name: 'products' })
  findAll(@Args('name', { nullable: true }) name?: string): Product[] {
    return this.productsService.findAll(name);
  }

  @Query(() => Product, { name: 'product' })
  findOne(@Args('id', { type: () => ID }) id: string): Product {
    return this.productsService.findOne(id);
  }

  @Mutation(() => Product)
  createProduct(@Args('input') input: CreateProductInput): Product {
    return this.productsService.create(input);
  }
}
```

---

## **3. Probar la API**

### **Ejemplo de consultas**

#### **Obtener todos los productos**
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

#### **Buscar productos por nombre**
```graphql
query {
  products(name: "Laptop") {
    id
    name
    description
    price
    inStock
  }
}
```

#### **Obtener un producto por ID**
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

---

Con esta configuración y ejemplos, puedes configurar y usar GraphQL en tu backend de manera eficiente. Si necesitas más ayuda, ¡avísame! 😊