package com.quizplatform.controller;
import com.quizplatform.entity.*; import com.quizplatform.repository.*; import org.springframework.security.core.context.SecurityContextHolder; import org.springframework.web.bind.annotation.*; import org.springframework.http.HttpStatus; import org.springframework.web.server.ResponseStatusException; import java.time.*; import java.util.*; import org.slf4j.*;
@RestController @RequestMapping("/api") public class AttemptController {
 private static final Logger log = LoggerFactory.getLogger(AttemptController.class);
 final UserRepository ur;final QuizRepository qr;final QuestionRepository qsr;final OptionRepository or;final AttemptRepository ar;final AnswerRepository ans;public AttemptController(UserRepository u,QuizRepository q,QuestionRepository qs,OptionRepository o,AttemptRepository a,AnswerRepository an){ur=u;qr=q;qsr=qs;or=o;ar=a;ans=an;} User me(){return ur.findByEmail(SecurityContextHolder.getContext().getAuthentication().getName()).orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Session expired"));}
 @PostMapping("/quizzes/{quizId}/start") public Map<String,Object> start(@PathVariable Long quizId){Quiz q=qr.findById(quizId).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Quiz not found"));if(q.status!=QuizStatus.PUBLISHED)throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Quiz unavailable");Attempt a=new Attempt();a.quiz=q;a.user=me();a.startedAt=Instant.now();ar.save(a);return Map.of("attemptId",a.id,"startedAt",a.startedAt,"expiresAt",a.startedAt.plusSeconds(q.durationMinutes*60L),"quizId",q.id);}
 @PostMapping("/attempts/{attemptId}/submit") public Map<String,Object> submitSimple(@PathVariable Long attemptId,@RequestBody Map<String,Object>b){
  try {
    log.info("Direct submission received for attempt {}", attemptId);
    Attempt a=ar.findById(attemptId).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Attempt record lost"));
    
    User currentUser = me();
    if(!a.user.id.equals(currentUser.id) && currentUser.role != Role.ADMIN) {
      throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Identity mismatch: You do not own this attempt. Current User: " + currentUser.email + ", Attempt Owner: " + a.user.email);
    }
    
    if(a.submitted) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Assessment already submitted");

    a.timeTakenSeconds = Math.min(Duration.between(a.startedAt, Instant.now()).getSeconds(), a.quiz.durationMinutes * 60L);
    List<Map<String,Object>> answers = (List<Map<String,Object>>)b.getOrDefault("answers", List.of());
    int correct=0, wrong=0, unanswered=0; double score=0, total=0;

    for(Question q : qsr.findByQuizId(a.quiz.id)){
      total += q.marks; Long selected = null;
      for(var x : answers) if(((Number)x.get("questionId")).longValue() == q.id && x.get("optionId")!=null) selected = ((Number)x.get("optionId")).longValue();
      Answer an = new Answer(); an.attempt = a; an.question = q;
      if(selected == null){ unanswered++; an.correct = false; }
      else {
        Option op = or.findById(selected).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Invalid option selection"));
        an.selectedOption = op; an.correct = op.correct;
        if(op.correct){ correct++; score += q.marks; } else { wrong++; score -= q.negativeMarks; }
      }
      ans.save(an);
    }
    a.correctAnswers=correct; a.incorrectAnswers=wrong; a.unanswered=unanswered; a.score=score;
    a.percentage = total == 0 ? 0 : Math.max(0, score/total*100);
    a.passed = a.percentage >= a.quiz.passingScore; a.submitted = true; a.completedAt = Instant.now();
    ar.save(a);
    return result(a);
  } catch (ResponseStatusException e) { throw e; } catch (Exception e) { log.error("Submission failed", e); throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Engine failure: " + e.getMessage()); }
 }
 @GetMapping("/attempts") public List<Attempt> history(){return ar.findByUserIdOrderByStartedAtDesc(me().id);} @GetMapping("/attempts/{id}") public Map<String,Object> detail(@PathVariable Long id){
  Attempt a=ar.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Attempt not found"));
  User currentUser = me();
  if(!a.user.id.equals(currentUser.id) && currentUser.role != Role.ADMIN) {
    throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Access denied: This attempt belongs to another learner");
  }
  return Map.of("attempt",a,"answers",ans.findByAttemptId(id).stream().map(x->Map.of("question",x.question.questionText,"selected",x.selectedOption==null?null:x.selectedOption.optionText,"correct",x.correct,"correctAnswer",or.findByQuestionId(x.question.id).stream().filter(o->o.correct).map(o->o.optionText).findFirst().orElse(""),"explanation",x.question.explanation)).toList());
 }
 Map<String,Object> result(Attempt a){return Map.of("id",a.id,"score",a.score,"percentage",a.percentage,"correct",a.correctAnswers,"incorrect",a.incorrectAnswers,"unanswered",a.unanswered,"passed",a.passed,"timeTakenSeconds",a.timeTakenSeconds);}
}
