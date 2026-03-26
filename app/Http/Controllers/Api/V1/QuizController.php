<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\QuizResource;
use App\Models\Quiz;
use Illuminate\Http\Request;

class QuizController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $courseIds = $user->enrollments()->pluck('course_id');

        $query = Quiz::query()->where('is_published', true);

        if ($request->filled('course_id')) {
            $courseId = (int) $request->input('course_id');
            abort_unless($courseIds->contains($courseId), 404);
            $query->where('course_id', $courseId);
        } else {
            if ($courseIds->isEmpty()) {
                return QuizResource::collection(Quiz::query()->whereRaw('1 = 0')->paginate(15));
            }

            $query->whereIn('course_id', $courseIds);
        }

        $quizzes = $query->orderByDesc('created_at')->paginate(15);

        return QuizResource::collection($quizzes);
    }

    public function show(Request $request, Quiz $quiz)
    {
        $user = $request->user();

        $isEnrolled = $user->enrollments()->where('course_id', $quiz->course_id)->exists();
        abort_unless($isEnrolled && $quiz->is_published, 404);

        $quiz->load([
            'questions' => function ($q) {
                $q->orderBy('position')->with(['options' => function ($q) {
                    $q->orderBy('position');
                }]);
            },
        ]);

        return new QuizResource($quiz);
    }

    public function store(Request $request)
    {
        return response()->json(['message' => 'Not implemented'], 501);
    }

    public function update(Request $request, Quiz $quiz)
    {
        return response()->json(['message' => 'Not implemented'], 501);
    }

    public function destroy(Request $request, Quiz $quiz)
    {
        return response()->json(['message' => 'Not implemented'], 501);
    }
}
