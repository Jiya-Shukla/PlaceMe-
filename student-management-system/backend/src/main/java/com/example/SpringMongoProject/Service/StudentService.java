package com.example.SpringMongoProject.Service;

import com.example.SpringMongoProject.Entity.Student;
import com.example.SpringMongoProject.Repository.StudentRepo;
import org.springframework.stereotype.Service;

@Service
public class StudentService {
    private final StudentRepo repo;

    public StudentService(StudentRepo repo) { this.repo = repo; }

    public void saveorUpdate(Student student) { repo.save(student); }
    public Iterable<Student> listAll() { return repo.findAll(); }
    public void delete(String id) { repo.deleteById(id); }
}
