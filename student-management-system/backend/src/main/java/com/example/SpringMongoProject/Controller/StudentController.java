package com.example.SpringMongoProject.Controller;

import com.example.SpringMongoProject.Entity.Student;
import com.example.SpringMongoProject.Service.StudentService;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/api/student")
public class StudentController {
    private final StudentService studentService;

    public StudentController(StudentService studentService) { this.studentService = studentService; }

    @PostMapping("/save")
    public String saveStudent(@RequestBody Student student) {
        studentService.saveorUpdate(student);
        return student.getId();
    }

    @GetMapping("/getAll")
    public Iterable<Student> getAllStudents() { return studentService.listAll(); }

    @PutMapping("/edit/{id}")
    public String update(@RequestBody Student student, @PathVariable String id) {
        student.setId(id);
        studentService.saveorUpdate(student);
        return id;
    }

    @DeleteMapping("/delete/{id}")
    public void delete(@PathVariable String id) { studentService.delete(id); }
}
