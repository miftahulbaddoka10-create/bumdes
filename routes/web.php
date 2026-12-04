<?php

use App\Http\Controllers\LoginController;
use App\Http\Controllers\StateController;
use Illuminate\Support\Facades\Route;

Route::get('/login', [LoginController::class, 'show'])->name('login');
Route::post('/login', [LoginController::class, 'login']);

Route::middleware('auth')->group(function () {
    Route::get('/', fn () => view('app'));
    Route::post('/logout', [LoginController::class, 'logout']);
    Route::get('/api/years', [StateController::class, 'years']);
    Route::get('/api/state/{year}', [StateController::class, 'show'])->whereNumber('year');
    Route::put('/api/state/{year}', [StateController::class, 'save'])->whereNumber('year');
});
