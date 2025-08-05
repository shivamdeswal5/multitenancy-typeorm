import { Injectable } from '@nestjs/common';
import { CreatePostDto } from './create-post.dto';
import { PostRepository } from '../../../infrastructure/repository/post/post.repository';
import { Post } from '../../../domain/post/post.entity';
import { Transactional } from 'typeorm-transactional';

@Injectable()
export class CreatePostHandler {
  constructor(private readonly postRepository: PostRepository) {}

  @Transactional()
  async handler(dto: CreatePostDto): Promise<Post> {
    return this.postRepository.create(dto);
  }
}
