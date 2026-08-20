package com.quizplatform.entity;
import jakarta.persistence.*;
@Entity @Table(name="options") public class Option { @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id; @ManyToOne(fetch=FetchType.LAZY) public Question question; @Column(nullable=false,length=2000) public String optionText; public boolean correct; }
