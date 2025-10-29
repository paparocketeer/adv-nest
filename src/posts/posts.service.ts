import { Injectable, NotFoundException } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { Post } from './entities/post.entity';

@Injectable()
export class PostsService {
  constructor(private supabaseService: SupabaseService) {}

  async create(createPostDto: CreatePostDto): Promise<Post> {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('posts')
      .insert([createPostDto])
      .select()
      .single();

    if (error) {
      throw new Error(`Failed to create post: ${error.message}`);
    }

    return data;
  }

  async findAll(): Promise<Post[]> {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('posts')
      .select('*');

    if (error) {
      throw new Error(`Failed to fetch posts: ${error.message}`);
    }

    return data || [];
  }

  async findOne(id: string): Promise<Post> {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('posts')
      .select('*')
      .eq('id', id)
      .single();

    if (error || !data) {
      throw new NotFoundException(`Post with ID ${id} not found`);
    }

    return data;
  }

  async update(id: string, updatePostDto: UpdatePostDto): Promise<Post> {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('posts')
      .update(updatePostDto)
      .eq('id', id)
      .select()
      .single();

    if (error || !data) {
      throw new NotFoundException(`Post with ID ${id} not found`);
    }

    return data;
  }

  async remove(id: string): Promise<void> {
    const { error } = await this.supabaseService
      .getClient()
      .from('posts')
      .delete()
      .eq('id', id);

    if (error) {
      throw new NotFoundException(`Post with ID ${id} not found`);
    }
  }
}
