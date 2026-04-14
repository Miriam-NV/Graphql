import { Args, ID, Mutation, Query, Resolver } from '@nestjs/graphql';
import { Product } from './product.model';
import { ProductsService } from './products.service';
import { CreateProductInput, UpdateProductInput } from './product.input';

@Resolver(() => Product)
export class ProductsResolver {
  constructor(private readonly productsService: ProductsService) {}

  @Query(() => [Product], { name: 'products' })
  async findAll(): Promise<Product[]> {
    return await this.productsService.findAll();
  }

  @Query(() => Product, { name: 'product' })
  async findOne(@Args('id', { type: () => ID }) id: string): Promise<Product> {
    return await this.productsService.findOne(id);
  }

  @Query(() => [Product], { name: 'productsByName' })
  async findByName(@Args('name') name: string): Promise<Product[]> {
    return await this.productsService.findByName(name);
  }

  @Mutation(() => Product)
  async createProduct(@Args('input') input: CreateProductInput): Promise<Product> {
    return await this.productsService.create(input);
  }

  @Mutation(() => Product)
  async updateProduct(
    @Args('id', { type: () => ID }) id: string,
    @Args('input') input: UpdateProductInput,
  ): Promise<Product> {
    return await this.productsService.update(id, input);
  }

  @Mutation(() => Boolean)
  async removeProduct(@Args('id', { type: () => ID }) id: string): Promise<boolean> {
    return await this.productsService.remove(id);
  }
}
