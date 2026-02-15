import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

export enum MenuCategory {
  BURGER = 'burger',
  PIZZA = 'pizza',
  MEXICAN = 'mexican',
  PASTA = 'pasta',
  NOODLES = 'noodles',
  YETSO = 'yetso',
  TRADITIONAL = 'traditional',
  SOFT_DRINK = 'soft_drink',
  HOT_BEVERAGE = 'hot_beverage',
  ALCOHOL_BEVERAGE = 'alcohol_beverage',
}

@Entity()
export class MenuItem {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  description: string;

  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @Column({
    type: 'enum',
    enum: MenuCategory,
  })
  category: MenuCategory;

  @Column({ nullable: true })
  image: string;

  @Column({ default: true })
  available: boolean;

  @Column('jsonb', { nullable: true })
  modification: object;

  @Column('jsonb', { nullable: true })
  addon: object;

  @Column('jsonb', { nullable: true })
  extra: object;

  @Column({ default: 0 })
  popularity: number;
}
