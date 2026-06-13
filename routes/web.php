<?php


use App\Http\Controllers\UnitController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\CustomerController;
use App\Http\Controllers\SupplierController;
use App\Http\Controllers\ProductController;
use Illuminate\Support\Facades\Route;


Route::get('/', function () {
    return view('layouts.app');
});

//Unit
Route::get('/units', [UnitController::class, 'index'])->name('units.index');
Route::post('/units/store', [UnitController::class, 'store'])->name('units.store');
Route::get('/units/fetch', [UnitController::class, 'fetchData'])->name('units.fetch');
Route::put('/units/update/{id}', [UnitController::class, 'update'])->name('units.update');
Route::delete('/units/delete/{id}', [UnitController::class, 'delete'])->name('units.delete');


//Customer
Route::get('/customers', [CustomerController::class, 'index'])->name('customers.index');
Route::post('/customers/store', [CustomerController::class, 'store'])->name('customers.store');
Route::get('/customers/fetch', [CustomerController::class, 'fetchData'])->name('customers.fetch');
Route::put('/customers/update/{id}', [CustomerController::class, 'update']);
Route::delete('/customers/delete/{id}', [CustomerController::class, 'delete']);

//Category
Route::get('/categories', [CategoryController::class, 'index'])->name('categories.index');
Route::get('/categories/store', [CategoryController::class, 'store'])->name('categories.store');
Route::get('/categories/fetch', [CategoryController::class, 'fetchData'])->name('categories.fetch');
Route::put('/categories/update/{id}', [CategoryController::class, 'update']);
Route::delete('/categories/delete/{id}', [CategoryController::class, 'delete']);


//Supplier
Route::get('/suppliers', [SupplierController::class, 'index'])->name('suppliers.index');
Route::get('/suppliers/fetch', [SupplierController::class, 'fetchData']);
Route::post('/suppliers/store', [SupplierController::class, 'store']);
Route::put('/suppliers/update/{id}', [SupplierController::class, 'update']);
Route::delete('/suppliers/delete/{id}', [SupplierController::class, 'delete']);
Route::get('/products', [ProductController::class, 'index'])->name('products.index');
Route::get('/products/fetch', [ProductController::class, 'fetchData'])->name('products.fetch');
Route::post('/products/store', [ProductController::class, 'store'])->name('products.store');
