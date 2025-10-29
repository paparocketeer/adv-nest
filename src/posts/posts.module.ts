import { Module } from '@nestjs/common';
import { SupabaseModule } from '../supabase/supabase.module';
import { PostsService } from './posts.service';
import { PostsController } from './posts.controller';

@Module({
  imports: [SupabaseModule],
  controllers: [PostsController],
  providers: [PostsService],
})
export class PostsModule {}
