<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class VideoHistoryUpsertRequest extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules()
    {
        return [
            'watched_seconds' => ['required', 'integer', 'min:0'],
            'last_watched_at' => ['sometimes', 'date'],
        ];
    }
}
