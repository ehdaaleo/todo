import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { Todo } from 'entities/todo.entity';
import { ExceptionsHandler } from '@nestjs/core/exceptions/exceptions-handler';

@Injectable()
export class TodoService {
  private  todos:Todo[]=[];
  private idCounter=1;
  create(createTodoDto: CreateTodoDto):Todo {
    const newTodo: Todo=
    {
      id:this.idCounter++,
      title:createTodoDto.title,
      description:createTodoDto.description,
      isCompleted:createTodoDto.isCompleted?? false
    }
    this.todos.push(newTodo);
    return newTodo;
  }

  findAll() {
    return this.todos;
  }

  findOne(id: number): Todo {
    const todo = this.todos.find(todo => todo.id === id);
    
    if (!todo) {
     throw new NotFoundException(`Todo with ID ${id} not found`);
    }
    
    return todo;
  }


  update(id: number, updateTodoDto: UpdateTodoDto): Todo {
    const todoIndex = this.todos.findIndex(todo => todo.id === id);
    
    if (todoIndex === -1) {
      throw new NotFoundException(`Todo with ID ${id} not found`);
    }
    
    const updatedTodo = {
      ...this.todos[todoIndex],
      ...updateTodoDto,
      id: this.todos[todoIndex].id, 
    };
    
    this.todos[todoIndex] = updatedTodo;
    return updatedTodo;
  }


  remove(id: number) {
    return `This action removes a #${id} todo`;
  }
}
