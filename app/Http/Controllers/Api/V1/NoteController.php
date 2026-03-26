<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\NoteStoreRequest;
use App\Http\Requests\NoteUpdateRequest;
use App\Http\Resources\NoteResource;
use App\Models\Note;
use Illuminate\Http\Request;

class NoteController extends Controller
{
    public function index(Request $request)
    {
        $notes = Note::where('user_id', $request->user()->id)
            ->orderByDesc('updated_at')
            ->paginate(25);

        return NoteResource::collection($notes);
    }

    public function store(NoteStoreRequest $request)
    {
        $validated = $request->validated();

        $note = Note::create([
            'user_id' => $request->user()->id,
            'course_id' => $validated['course_id'] ?? null,
            'lesson_id' => $validated['lesson_id'] ?? null,
            'body' => $validated['body'],
        ]);

        return (new NoteResource($note))->response()->setStatusCode(201);
    }

    public function show(Request $request, Note $note)
    {
        abort_unless($note->user_id === $request->user()->id, 404);

        return new NoteResource($note);
    }

    public function update(NoteUpdateRequest $request, Note $note)
    {
        abort_unless($note->user_id === $request->user()->id, 404);

        $validated = $request->validated();

        $note->update([
            'course_id' => $validated['course_id'] ?? null,
            'lesson_id' => $validated['lesson_id'] ?? null,
            'body' => $validated['body'],
        ]);

        return new NoteResource($note);
    }

    public function destroy(Request $request, Note $note)
    {
        abort_unless($note->user_id === $request->user()->id, 404);

        $note->delete();

        return response()->json(['message' => 'Deleted']);
    }
}
