package com.example.SpringMongoProject.Entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "companies")
public class Company {
    @Id
    private String id;
    private String name;
    private Double packageLpa;
    private Double minCgpa;
    private String skill;
    private String driveDate;

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String v) { this.name = v; }
    public Double getPackageLpa() { return packageLpa; }
    public void setPackageLpa(Double v) { this.packageLpa = v; }
    public Double getMinCgpa() { return minCgpa; }
    public void setMinCgpa(Double v) { this.minCgpa = v; }
    public String getDriveDate() { return driveDate; }
    public void setDriveDate(String v) { this.driveDate = v; }
    public String getSkill() { return skill; }
    public void setSkill(String v) { this.skill = v; }
}
