package com.quizplatform.repository; import com.quizplatform.entity.Category; import org.springframework.data.jpa.repository.JpaRepository; import java.util.*;
public interface CategoryRepository extends JpaRepository<Category,Long> { }
