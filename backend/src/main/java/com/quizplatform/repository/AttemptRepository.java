package com.quizplatform.repository; import com.quizplatform.entity.Attempt; import org.springframework.data.jpa.repository.JpaRepository; import java.util.*;
public interface AttemptRepository extends JpaRepository<Attempt,Long> { List<Attempt> findByUserIdOrderByStartedAtDesc(Long userId); long countByQuizId(Long quizId); }
