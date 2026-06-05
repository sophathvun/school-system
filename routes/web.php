<?php


use App\Http\Controllers\UnitController;
use App\Http\Controllers\CustomerController;
use App\Models\Unit;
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


//Customer
Route::get('/customers',[CustomerController::class, 'index'])->name('customers.index');
Route::post('/customers/store',[CustomerController::class, 'store'])->name('customers.store');
Route::get('/customers/fetch',[CustomerController::class, 'fetchData'])->name('customers.fetch');
