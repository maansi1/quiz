package com.quizplatform.entity;
import jakarta.persistence.*; import java.time.*;
@Entity @Table(name="attempts") public class Attempt { @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id; @ManyToOne(fetch=FetchType.EAGER) public Quiz quiz; @ManyToOne(fetch=FetchType.EAGER) public User user; public double score; public double percentage; public int correctAnswers; public int incorrectAnswers; public int unanswered; public long timeTakenSeconds; public boolean passed; public Instant startedAt=Instant.now(); public Instant completedAt; public boolean submitted=false; }
