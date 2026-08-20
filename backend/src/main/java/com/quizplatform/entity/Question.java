package com.quizplatform.entity;
import jakarta.persistence.*; import java.time.*;
@Entity @Table(name="questions") public class Question { @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id; @ManyToOne(fetch=FetchType.LAZY) public Quiz quiz; @Column(nullable=false,length=5000) public String questionText; public double marks=1; public double negativeMarks=0; @Column(length=5000) public String explanation; @Enumerated(EnumType.STRING) public Difficulty difficulty=Difficulty.BEGINNER; public Instant createdAt=Instant.now(); }
