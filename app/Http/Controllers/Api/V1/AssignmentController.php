<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\AssignmentResource;
use App\Models\Assignment;
use App\Models\AssignmentCompletion;
use Carbon\Carbon;
use Illuminate\Http\Request;

class AssignmentController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $courseIds = $user->enrollments()->pluck('course_id');

        $assignments = $courseIds->isEmpty()
            ? Assignment::query()->whereRaw('1 = 0')->paginate(15)
            : Assignment::whereIn('course_id', $courseIds)
                ->withCount([
                    'completions as is_completed' => function ($q) use ($user) {
                        $q->where('user_id', $user->id);
                    },
                ])
                ->orderByRaw('due_at is null asc')
                ->orderBy('due_at')
                ->paginate(15);

        return AssignmentResource::collection($assignments);
    }

    public function show(Request $request, Assignment $assignment)
    {
        $user = $request->user();

        $isEnrolled = $user->enrollments()->where('course_id', $assignment->course_id)->exists();
        abort_unless($isEnrolled, 404);

        $assignment->loadCount([
            'completions as is_completed' => function ($q) use ($user) {
                $q->where('user_id', $user->id);
            },
        ]);

        return new AssignmentResource($assignment);
    }

    public function complete(Request $request, Assignment $assignment)
    {
        $user = $request->user();

        $isEnrolled = $user->enrollments()->where('course_id', $assignment->course_id)->exists();
        abort_unless($isEnrolled, 404);

        AssignmentCompletion::updateOrCreate(
            ['assignment_id' => $assignment->id, 'user_id' => $user->id],
            ['completed_at' => Carbon::now()]
        );

        $assignment->loadCount([
            'completions as is_completed' => function ($q) use ($user) {
                $q->where('user_id', $user->id);
            },
        ]);

        return new AssignmentResource($assignment);
    }

    public function store(Request $request)
    {
        return response()->json(['message' => 'Not implemented'], 501);
    }

    public function update(Request $request, Assignment $assignment)
    {
        return response()->json(['message' => 'Not implemented'], 501);
    }

    public function destroy(Request $request, Assignment $assignment)
    {
        return response()->json(['message' => 'Not implemented'], 501);
    }
}
