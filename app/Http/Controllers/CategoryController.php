<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CategoryController extends Controller
{
    // return view for categories page
    public function index()
    {
        return view('categories');
    }

    // fetch all categories
    public function fetchData(Request $request)
    {
        $perPage = $request->query('perPage') ?? 10;
        $search = $request->query('search') ?? '';

        $categories = Category::query()
            ->when($search, function ($query) use ($search) {
                $query->where('category_name', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%");
            })->paginate($perPage);

        return response()->json($categories);
    }

    // create new category
    public function store(Request $request)
    {
        // validate request data
        $validator = Validator::make($request->all(), [
            'category_name' => ['required', 'string', 'max:20', 'unique:tb_categories,category_name'],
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

        Category::create($data);
        return response()->json([
            'status' => 'success',
            'message' => 'Category created successfully',
        ]);
    }

    // update category
    public function update(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'category_name' => ['required', 'string', 'max:20', 'unique:tb_categories,category_name,' . $id],
            'description' => ['nullable', 'string'],
            'status' => ['required', 'boolean'],
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 'error',
                'errors' => $validator->errors(),
            ], 422);
        }

        $category = Category::findOrFail($id);
        $data = $validator->validated();

        $category->update($data);

        return response()->json([
            'status' => 'success',
            'message' => 'Category updated successfully',
        ]);
    }

    // delete category
    public function delete($id)
    {
        $category = Category::findOrFail($id);
        $category->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'Category deleted successfully',
        ]);
    }
}
