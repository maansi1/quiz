package com.quizplatform.entity;
import jakarta.persistence.*; import java.time.*;
@Entity @Table(name="users") public class User {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;
 @Column(nullable=false) public String name;
 @Column(nullable=false,unique=true) public String email;
 @Column(nullable=false) public String password;
 @Enumerated(EnumType.STRING) public Role role=Role.STUDENT;
 public boolean active=true; public Instant createdAt=Instant.now();
}
