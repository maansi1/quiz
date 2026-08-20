package com.quizplatform.controller;
import com.quizplatform.entity.*; import com.quizplatform.repository.*; import org.springframework.web.bind.annotation.*; import java.util.*;
@RestController @RequestMapping("/api/admin") public class AdminController {
    final UserRepository u; final QuizRepository q; final QuestionRepository qs; final AttemptRepository a;
    public AdminController(UserRepository u, QuizRepository q, QuestionRepository qs, AttemptRepository a) {
        this.u = u; this.q = q; this.qs = qs; this.a = a;
    }
    @GetMapping("/users") public List<User> users() { return u.findAll(); }
    @GetMapping("/quizzes") public List<Quiz> quizzes() { return q.findAll(); }
    @PatchMapping("/users/{id}/status") public User status(@PathVariable Long id) {
        User x = u.findById(id).orElseThrow(); x.active = !x.active; return u.save(x);
    }
    @DeleteMapping("/users/{id}") public void del(@PathVariable Long id) { u.deleteById(id); }
    @GetMapping("/attempts") public List<Attempt> attempts() { return a.findAll(); }
    @GetMapping("/analytics") public Map<String, Object> analytics() {
        long students = u.countByRole(Role.STUDENT);
        long quizzes = q.count();
        long questions = qs.count();
        long attempts = a.count();
        double avg = a.findAll().stream().mapToDouble(x -> x.percentage).average().orElse(0);
        long passed = a.findAll().stream().filter(x -> x.passed).count();
        return Map.of("students", students, "quizzes", quizzes, "questions", questions, "attempts", attempts, "averageScore", avg, "passed", passed, "failed", attempts - passed);
    }
}
