package com.example.SpringMongoProject.Controller;

import com.example.SpringMongoProject.Entity.Company;
import com.example.SpringMongoProject.Repository.CompanyRepo;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/api/company")
public class CompanyController {
    private final CompanyRepo repo;

    public CompanyController(CompanyRepo repo) { this.repo = repo; }

    @PostMapping("/save")
    public Company save(@RequestBody Company company) { return repo.save(company); }

    @GetMapping("/getAll")
    public Iterable<Company> getAll() { return repo.findAll(); }

    @DeleteMapping("/delete/{id}")
    public void delete(@PathVariable String id) { repo.deleteById(id); }
}
