import { Entity, Column } from "typeorm";

@Entity()
export class Product{
    id: number;
    title: string;
    description: string;
    price: number;
    createAt: Date;
    updateAt: Date;
}