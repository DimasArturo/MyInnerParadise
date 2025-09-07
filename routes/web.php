<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::get('/contacto', function () {
    return Inertia::render('contacto');
})->name('contacto');

Route::get('/estado-reserva', function () {
    return Inertia::render('EstadoReserva');
})->name('estado-reserva');



Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
