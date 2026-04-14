import { Field, InputType, Float, PartialType } from '@nestjs/graphql';

@InputType()
export class CreateProductInput {
  @Field()
  name!: string;

  @Field()
  description!: string;

  @Field(() => Float)
  price!: number;

  @Field({ defaultValue: true })
  inStock!: boolean;
}

@InputType()
export class UpdateProductInput extends PartialType(CreateProductInput) {}
