import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product } from './product.model';
import { CreateProductInput, UpdateProductInput } from './product.input';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel('Product') private productModel: Model<Product>,
  ) {}

  async findAll(): Promise<Product[]> {
    return this.productModel.find().exec();
  }

  async findOne(id: string): Promise<Product> {
    const product = await this.productModel.findById(id).exec();
    if (!product) {
      throw new NotFoundException(`Producto con id ${id} no encontrado`);
    }
    return product;
  }

  async create(input: CreateProductInput): Promise<Product> {
    const created = new this.productModel(input);
    return created.save();
  }

  async update(id: string, input: UpdateProductInput): Promise<Product> {
    const product = await this.productModel
      .findByIdAndUpdate(id, input, { new: true })
      .exec();
    if (!product) {
      throw new NotFoundException(`Producto con id ${id} no encontrado`);
    }
    return product;
  }

  async remove(id: string): Promise<boolean> {
    const result = await this.productModel.deleteOne({ _id: id }).exec();
    if (result.deletedCount === 0) {
      throw new NotFoundException(`Producto con id ${id} no encontrado`);
    }
    return true;
  }

  async findByName(name: string): Promise<Product[]> {
    return this.productModel
      .find({ name: { $regex: name, $options: 'i' } })
      .exec();
  }
}
