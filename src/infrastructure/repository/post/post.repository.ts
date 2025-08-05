import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Post } from 'src/domain/post/post.entity';

@Injectable()
export class PostRepository {
    constructor(
        @InjectRepository(Post)
        private readonly repository: Repository<Post>,
        private readonly dataSource: DataSource,

    ) { }


    async create(data: Partial<Post>): Promise<Post> {
        const user = this.repository.create(data);
        return await this.repository.save(user);
    }

}
