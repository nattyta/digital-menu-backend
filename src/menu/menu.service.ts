import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MenuItem } from './entities/menu-item.entity';
import { CreateMenuDto } from './dto/create-menu.dto';
import { UpdateMenuDto } from './dto/update-menu.dto';

@Injectable()
export class MenuService {
  constructor(
    @InjectRepository(MenuItem)
    private menuRepository: Repository<MenuItem>,
  ) {}

  create(createMenuDto: CreateMenuDto) {
    const menuItem = this.menuRepository.create(createMenuDto);
    return this.menuRepository.save(menuItem);
  }

  findAll() {
    return this.menuRepository.find();
  }

  async findOne(id: number) {
    const menuItem = await this.menuRepository.findOneBy({ id });
    if (!menuItem) throw new NotFoundException('Menu item not found');
    return menuItem;
  }

  async update(id: number, updateMenuDto: UpdateMenuDto) {
    await this.menuRepository.update(id, updateMenuDto);
    return this.findOne(id);
  }

  async remove(id: number) {
    const menuItem = await this.findOne(id);
    return this.menuRepository.remove(menuItem);
  }
}
