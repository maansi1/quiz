package com.quizplatform.entity;
import jakarta.persistence.*; import java.time.*;
@Entity @Table(name="categories") public class Category { @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id; @Column(nullable=false,unique=true) public String name; public String description; public Instant createdAt=Instant.now(); }
