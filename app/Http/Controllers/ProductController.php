<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ProductController extends Controller
{
    public function index()
    {
        return view('product');
    }

    // fetch all products
    public function fetchData(Request $request)
    {
        $perPage = $request->query('perPage') ?? 10;
        $search = $request->query('search') ?? '';

        $products = Product::query()
            ->when($search, function ($query) use ($search) {
                $query->where('product_name', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%");
            })->paginate($perPage);

        return response()->json($products);
    }

    // create new product
    public function store(Request $request)
    {
        // validate request data
        $validator = Validator::make($request->all(), [
            'product_code' => ['required', 'string', 'max:20', 'unique:tb_products,product_code'],
            'product_name' => ['required', 'string', 'max:100'],
            'description' => ['nullable', 'string'],
            'category_id' => ['required', 'exists:tb_categories,id'],
            'unit_id' => ['required', 'exists:tb_units,id'],
            'cost_price' => ['required', 'numeric', 'min:0'],
            'selling_price' => ['required', 'numeric', 'min:0'],
            'stock_quantity' => ['required', 'numeric', 'min:0'],
            'reorder_level' => ['required', 'numeric', 'min:0'],
            'image' => ['nullable', 'string'],
            'status' => ['required', 'boolean'],
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 'error',
                'message' => $validator->errors(),
            ], 422);
        }

        $data = $validator->validated();

        Product::create($data);
        return response()->json([
            'status' => 'success',
            'message' => 'Product created successfully',
        ]);
    }
}
