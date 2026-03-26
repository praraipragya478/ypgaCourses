<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\QuizSubmitRequest;
use App\Http\Resources\QuizAttemptResource;
use App\Models\Quiz;
use App\Models\QuizAnswer;
use App\Models\QuizAttempt;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class QuizAttemptController extends Controller
{
    public function index(Request $request)
    {
        $attempts = QuizAttempt::where('user_id', $request->user()->id)
            ->with('quiz')
            ->orderByDesc('created_at')
            ->paginate(15);

        $payload = $attempts->getCollection()->map(function ($attempt) {
            $data = (new QuizAttemptResource($attempt))->toArray(request());

            $data['quiz'] = $attempt->quiz ? [
                'id' => $attempt->quiz->id,
                'course_id' => $attempt->quiz->course_id,
                'title' => $attempt->quiz->title,
            ] : null;

            return $data;
        });

        return response()->json([
            'data' => $payload,
            'meta' => [
                'current_page' => $attempts->currentPage(),
                'last_page' => $attempts->lastPage(),
                'per_page' => $attempts->perPage(),
                'total' => $attempts->total(),
            ],
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'quiz_id' => ['required', 'integer', 'exists:quizzes,id'],
        ]);

        $user = $request->user();
        $quiz = Quiz::with(['questions.options'])->findOrFail((int) $request->input('quiz_id'));

        $isEnrolled = $user->enrollments()->where('course_id', $quiz->course_id)->exists();
        abort_unless($isEnrolled && $quiz->is_published, 404);

        $maxScore = (int) $quiz->questions->sum('points');

        $attempt = QuizAttempt::create([
            'quiz_id' => $quiz->id,
            'user_id' => $user->id,
            'status' => 'in_progress',
            'started_at' => Carbon::now(),
            'max_score' => $maxScore,
        ]);

        return (new QuizAttemptResource($attempt))->response()->setStatusCode(201);
    }

    public function show(Request $request, QuizAttempt $quizAttempt)
    {
        abort_unless($quizAttempt->user_id === $request->user()->id, 404);

        $quizAttempt->load('quiz');

        return response()->json([
            'attempt' => (new QuizAttemptResource($quizAttempt))->toArray($request),
            'quiz' => $quizAttempt->quiz ? [
                'id' => $quizAttempt->quiz->id,
                'course_id' => $quizAttempt->quiz->course_id,
                'title' => $quizAttempt->quiz->title,
            ] : null,
        ]);
    }

    public function submit(QuizSubmitRequest $request, QuizAttempt $quizAttempt)
    {
        $user = $request->user();
        abort_unless($quizAttempt->user_id === $user->id, 404);

        if ($quizAttempt->status !== 'in_progress') {
            throw ValidationException::withMessages([
                'attempt' => ['This attempt is not in progress.'],
            ]);
        }

        $quizAttempt->load(['quiz.questions.options']);

        $questions = $quizAttempt->quiz->questions->keyBy('id');

        $answers = collect($request->validated()['answers']);

        foreach ($answers as $answer) {
            $questionId = (int) ($answer['question_id'] ?? 0);

            if (!$questions->has($questionId)) {
                throw ValidationException::withMessages([
                    'answers' => ['One or more questions do not belong to this quiz.'],
                ]);
            }
        }

        $score = 0;

        DB::transaction(function () use ($quizAttempt, $answers, $questions, &$score) {
            foreach ($answers as $answer) {
                $questionId = (int) $answer['question_id'];
                $optionId = isset($answer['option_id']) ? (int) $answer['option_id'] : null;

                $question = $questions->get($questionId);

                $selectedOption = null;

                if ($optionId !== null) {
                    $selectedOption = $question->options->firstWhere('id', $optionId);

                    if (!$selectedOption) {
                        throw ValidationException::withMessages([
                            'answers' => ['One or more options do not belong to the specified question.'],
                        ]);
                    }
                }

                $isCorrect = (bool) ($selectedOption && $selectedOption->is_correct);
                $awarded = $isCorrect ? (int) $question->points : 0;

                QuizAnswer::updateOrCreate(
                    ['quiz_attempt_id' => $quizAttempt->id, 'quiz_question_id' => $question->id],
                    [
                        'quiz_option_id' => $selectedOption ? $selectedOption->id : null,
                        'is_correct' => $isCorrect,
                        'awarded_points' => $awarded,
                    ]
                );

                $score += $awarded;
            }

            $quizAttempt->update([
                'status' => 'submitted',
                'submitted_at' => Carbon::now(),
                'score' => $score,
                'max_score' => (int) $questions->sum('points'),
            ]);
        });

        $quizAttempt->refresh();

        return new QuizAttemptResource($quizAttempt);
    }

    public function update(Request $request, QuizAttempt $quizAttempt)
    {
        return response()->json(['message' => 'Not implemented'], 501);
    }

    public function destroy(Request $request, QuizAttempt $quizAttempt)
    {
        return response()->json(['message' => 'Not implemented'], 501);
    }
}
