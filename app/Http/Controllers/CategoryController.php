<?php

namespace App\Http\Controllers;

use App\Models\Categories;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    // Return view for categories page
    public function index()
    {
        return view('categories');
    }

    // Create new category
    public function store(Request $request)
    {
        $data = $request->validate([
            'category_name' => 'required|string|max:255',
            'description'   => 'nullable|string',
            'status'        => 'required|boolean',
        ]);

        Categories::create($data);

        return response()->json([
            'status'  => 'success',
            'message' => 'Category created successfully',
        ]);
    }

    // Fetch all categories
    public function fetchData()
    {
        $categories = Categories::all();

        return response()->json($categories);
    }
}