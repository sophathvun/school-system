<?php

use App\Http\Controllers\UnitController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('layouts.app');
});

Route::get('/categories', function () {
    return view('categories');
});

Route::get('/units', [UnitController::class, 'index'])->name('units.index');
Route::post('/units/store', [UnitController::class, 'store'])->name('units.store');
Route::get('/units/fetch', [UnitController::class, 'fetchData'])->name('units.fetch');
