package com.example.SpringMongoProject.Repository;

import com.example.SpringMongoProject.Entity.Company;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface CompanyRepo extends MongoRepository<Company, String> {
}
