package com.quizplatform.repository; import com.quizplatform.entity.Quiz; import org.springframework.data.jpa.repository.JpaRepository; import java.util.*;
public interface QuizRepository extends JpaRepository<Quiz,Long> { List<Quiz> findByStatus(com.quizplatform.entity.QuizStatus status); }
