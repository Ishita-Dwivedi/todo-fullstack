package com.example.todo.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.todo.model.Todo;
import com.example.todo.repository.TodoRepository;

@Service
public class TodoService {

    @Autowired
    private TodoRepository repo;

    // Get all todos
    public List<Todo> getAllTodos(){
        return repo.findAll();
    }

    // Add a new todo
    public Todo addTodo(Todo todo){
        return repo.save(todo);
    }

    // Delete a todo
    public void deleteTodo(Long id){
        repo.deleteById(id);
    }
    

    // Update a todo
    public Todo updateTodo(Long id, Todo todo){
        Todo existing = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Todo not found with id: " + id));

        existing.setTitle(todo.getTitle());
        existing.setCompleted(todo.isCompleted());

        return repo.save(existing);
    }
}