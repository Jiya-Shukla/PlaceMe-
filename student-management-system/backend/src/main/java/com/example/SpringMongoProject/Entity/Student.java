package com.example.SpringMongoProject.Entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "students")
public class Student {
    @Id
    private String id;
    private String studentname;
    private String studentaddress;
    private String mobile;
    private String branch;
    private Double cgpa;
    private String skills;
    private String status;
    private String resume;

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getStudentname() { return studentname; }
    public void setStudentname(String v) { this.studentname = v; }
    public String getStudentaddress() { return studentaddress; }
    public void setStudentaddress(String v) { this.studentaddress = v; }
    public String getMobile() { return mobile; }
    public void setMobile(String v) { this.mobile = v; }
    public String getBranch() { return branch; }
    public void setBranch(String v) { this.branch = v; }
    public Double getCgpa() { return cgpa; }
    public void setCgpa(Double v) { this.cgpa = v; }
    public String getResume() { return resume; }
    public void setResume(String v) { this.resume = v; }
    public String getStatus() { return status; }
    public void setStatus(String v) { this.status = v; }
    public String getSkills() { return skills; }
    public void setSkills(String v) { this.skills = v; }
}
