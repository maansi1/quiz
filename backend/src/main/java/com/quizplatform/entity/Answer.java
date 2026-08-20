package com.quizplatform.entity;
import jakarta.persistence.*;
@Entity @Table(name="answers") public class Answer { @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id; @ManyToOne(fetch=FetchType.LAZY) public Attempt attempt; @ManyToOne(fetch=FetchType.EAGER) public Question question; @ManyToOne(fetch=FetchType.EAGER) public Option selectedOption; public boolean correct; }
