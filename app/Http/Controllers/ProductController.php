<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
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

        $products = Product::with(['category', 'unit'])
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
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'status' => ['required', 'boolean'],
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 'error',
                'message' => $validator->errors(),
            ], 422);
        }

        $data = $validator->validated();
        if ($request->hasFile('image')) {

            // Delete old image
            if (!empty($products->image) && Storage::disk('public')->exists($products->image)) {
                Storage::disk('public')->delete($products->image);
            }

            $fileName = time() . '_' . uniqid() . '.' . $request->image->getClientOriginalExtension();
            $data['image'] = $request->image->storeAs('products', $fileName, 'public');
        }

        Product::create($data);
        return response()->json([
            'status' => 'success',
            'message' => 'Product created successfully',
        ]);
    }
}
