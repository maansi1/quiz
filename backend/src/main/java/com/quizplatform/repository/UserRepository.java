package com.quizplatform.repository; import com.quizplatform.entity.User; import org.springframework.data.jpa.repository.JpaRepository; import java.util.*;
public interface UserRepository extends JpaRepository<User,Long> { Optional<User> findByEmail(String email); long countByRole(com.quizplatform.entity.Role role); }
