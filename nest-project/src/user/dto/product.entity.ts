import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

// An entity is a TypeScript class that TypeORM maps to a database table.
@Entity()
export class Product {
    // TypeORM generates this value when a new product is inserted.
    @PrimaryGeneratedColumn()
    id: number;

    // Each property with @Column becomes a table column.
    @Column({ length: 120 })
    title: string;

    // PostgreSQL stores the full product description as text.
    @Column({ type: 'text' })
    description: string;

    // Stores money with at most 10 total digits and 2 digits after the decimal point.
    @Column('decimal', { precision: 10, scale: 2 })
    price: number;

    // TypeORM sets this timestamp when the row is first inserted.
    @CreateDateColumn()
    createdAt: Date;

    // TypeORM refreshes this timestamp whenever the row is updated.
    @UpdateDateColumn()
    updatedAt: Date;
}