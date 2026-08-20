package com.quizplatform.repository; import com.quizplatform.entity.Option; import org.springframework.data.jpa.repository.JpaRepository; import java.util.*;
public interface OptionRepository extends JpaRepository<Option,Long> { List<Option> findByQuestionId(Long questionId); }
