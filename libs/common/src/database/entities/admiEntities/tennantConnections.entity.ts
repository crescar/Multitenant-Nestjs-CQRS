import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity({
    name: 'tennant_connections',
})
export class TennantConnectionsEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({
        unique: true,
        name: 'tennant_id',
    })
    tennantId: string;
    
    @Column()
    host: string

    @Column()
    port: string;

    @Column()
    database: string;
    
    @Column()
    username: string;

    @Column()
    password: string;

}