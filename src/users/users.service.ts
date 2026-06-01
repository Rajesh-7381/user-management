import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {

  constructor(
    @InjectModel(User)
    private userModel: typeof User
  ) {}
  create(data: CreateUserDto) {
    return this.userModel.create(data);
  }

  findAll() {
    return this.userModel.findAll();
  }

  findOne(id: number) {
    return this.userModel.findByPk(id);
  }

  async update(id: number, data: UpdateUserDto) {
    await this.userModel.update(data, { where: { id } });
    return this.findOne(id);
  }

  delete(id: number) {
    return this.userModel.destroy({ where: { id } });
  }
}
