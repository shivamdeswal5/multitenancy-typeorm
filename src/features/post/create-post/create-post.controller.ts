import { Body, Controller, Post as HttpPost } from '@nestjs/common';
import { CreatePostDto } from './create-post.dto';
import { CreatePostHandler } from './create-post.handler';
import { Post as PostEntity } from '../../../domain/post/post.entity';

@Controller('posts')
export class CreatePostController {
  constructor(private readonly handler: CreatePostHandler) {}

  @HttpPost()
  async create(@Body() dto: CreatePostDto): Promise<PostEntity> {
    return this.handler.handler(dto);
  }
}
