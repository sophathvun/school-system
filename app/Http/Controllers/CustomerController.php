<?php

namespace App\Http\Controllers;

use App\Models\Customer;
use Illuminate\Http\Request;

class CustomerController extends Controller
{
        public function index()
    {
        
        return view('customers');
    }

        public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:50',
            'phone' => 'nullable|string|max:20'
        ]);

        Customer::create($data);
        return response()->json([
            'status' => 'success',
            'message' => 'Customer created successfully',
        ]);
    }
        public function fetchData()
    {
        $customers = Customer::all();
        return response()->json($customers);
    }
}
