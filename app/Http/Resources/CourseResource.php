<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class CourseResource extends JsonResource
{
    public function toArray($request)
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'slug' => $this->slug,
            'description' => $this->description,
            'level' => $this->level,
            'price_cents' => $this->price_cents,
            'currency' => $this->currency,
            'is_published' => (bool) $this->is_published,
            'published_at' => optional($this->published_at)->toIso8601String(),
            'created_at' => optional($this->created_at)->toIso8601String(),
            'updated_at' => optional($this->updated_at)->toIso8601String(),
            'lessons' => LessonResource::collection($this->whenLoaded('lessons')),
            'assignments' => AssignmentResource::collection($this->whenLoaded('assignments')),
        ];
    }
}
