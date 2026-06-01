/* eslint-disable prettier/prettier */
import { Column, Model } from 'sequelize-typescript';
import { Role } from 'src/enums/role.enum';

export class User extends Model {

    @Column
    name: string;

    @Column
    email: string;

    @Column
    password: string;

    @Column({
    defaultValue: Role.USER
  })
  role: Role;

}