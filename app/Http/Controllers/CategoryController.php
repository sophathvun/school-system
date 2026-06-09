<?php

namespace App\Http\Controllers;

use App\Models\Categories;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CategoryController extends Controller
{
    // Return view for categories page
    public function index()
    {
        return view('categories');
    }

    // create new category
    public function store(Request $request)
    {
        // validate request data
        $validator = Validator::make($request->all(), [
            'category_name' => ['required', 'string', 'max:255', 'unique:tb_categories,category_name'],
            'description' => ['required', 'string'], // required for testing
            'status' => ['required', 'boolean'],
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 'error',
                'message' => $validator->errors(),
            ], 422);
        }

        $data = $validator->validated();

        Categories::create($data);
        return response()->json([
            'status' => 'success',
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