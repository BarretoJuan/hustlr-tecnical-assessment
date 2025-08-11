import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from './entities/product.entity';
import { Equal, Repository } from 'typeorm';
import { DeepPartial } from 'typeorm';
import { ApparelType } from 'src/commons/apparel.type';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product) private productRepository: Repository<Product>,
  ) {}

  create(createProductDto: DeepPartial<Product>) {
    return this.productRepository.save(createProductDto);
  }

  find({ queryParam }: { queryParam?: ApparelType }) {
    if (queryParam) {
      return this.productRepository.find({
        where: { apparel: Equal(queryParam) },
      });
    }
    return this.productRepository.find();
  }

  async findOne(id: string) {
    try {
      const product = await this.productRepository.findOne({
        where: { id: Equal(id) },
      });

      return product;
    } catch (error) {
      throw new NotFoundException('Product not found');
    }
  }
}
