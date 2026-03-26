<?php

use App\Http\Controllers\Api\V1\AssignmentController;
use App\Http\Controllers\Api\V1\AuthController;
use App\Http\Controllers\Api\V1\DashboardController;
use App\Http\Controllers\Api\V1\InvoiceController;
use App\Http\Controllers\Api\V1\LearningController;
use App\Http\Controllers\Api\V1\NoteController;
use App\Http\Controllers\Api\V1\OrderController;
use App\Http\Controllers\Api\V1\PaymentController;
use App\Http\Controllers\Api\V1\QuizAttemptController;
use App\Http\Controllers\Api\V1\QuizController;
use App\Http\Controllers\Api\V1\SubscriptionController;
use App\Http\Controllers\Api\V1\VideoHistoryController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {
    Route::prefix('auth')->group(function () {
        Route::post('register', [AuthController::class, 'register']);
        Route::post('login', [AuthController::class, 'login']);

        Route::middleware('auth:sanctum')->group(function () {
            Route::post('logout', [AuthController::class, 'logout']);
            Route::get('me', [AuthController::class, 'me']);
        });
    });

    Route::middleware('auth:sanctum')->group(function () {
        Route::get('dashboard', DashboardController::class);

        Route::apiResource('orders', OrderController::class)->only(['index', 'show']);
        Route::apiResource('payments', PaymentController::class)->only(['index', 'show']);
        Route::apiResource('invoices', InvoiceController::class)->only(['index', 'show']);
        Route::apiResource('subscriptions', SubscriptionController::class)->only(['index', 'show']);

        Route::get('learning', [LearningController::class, 'index']);
        Route::get('learning/courses/{course}', [LearningController::class, 'show']);
        Route::get('learning/lessons/{lesson}', [LearningController::class, 'lesson']);

        Route::get('assignments', [AssignmentController::class, 'index']);
        Route::get('assignments/{assignment}', [AssignmentController::class, 'show']);
        Route::post('assignments/{assignment}/complete', [AssignmentController::class, 'complete']);

        Route::get('video-history', [VideoHistoryController::class, 'index']);
        Route::put('video-history/lessons/{lesson}', [VideoHistoryController::class, 'upsert']);

        Route::apiResource('notes', NoteController::class);

        Route::get('quizzes', [QuizController::class, 'index']);
        Route::get('quizzes/{quiz}', [QuizController::class, 'show']);

        Route::get('quiz-attempts', [QuizAttemptController::class, 'index']);
        Route::post('quiz-attempts', [QuizAttemptController::class, 'store']);
        Route::get('quiz-attempts/{quizAttempt}', [QuizAttemptController::class, 'show']);
        Route::post('quiz-attempts/{quizAttempt}/submit', [QuizAttemptController::class, 'submit']);
    });
});
