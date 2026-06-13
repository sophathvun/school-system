@php
    $categories = \App\Helpers\SelectHelper::categories();
    $units = \App\Helpers\SelectHelper::units();
@endphp

<div class="alert alert-danger d-none" role="alert" data-form-alert></div>
<div class="row g-3">
    <input type="hidden" name="product_id" id="product_id">
    <div class="col-4">
        <label class="form-label">Product Code</label>
        <input type="text" class="form-control" name="product_code" id="product_code" placeholder="Enter product code">
        <span class="invalid-feedback" data-error-for="product_code"></span>
    </div>
    <div class="col-4">
        <label class="form-label">Product Name</label>
        <input type="text" class="form-control" name="product_name" id="product_name"
            placeholder="Enter product name">
        <span class="invalid-feedback" data-error-for="product_name"></span>
    </div>
    <div class="col-4">
        <label class="form-label">Description</label>
        <textarea class="form-control" name="description" id="description" placeholder="Enter description" rows="1"></textarea>
        <span class="invalid-feedback" data-error-for="description"></span>
    </div>
    <div class="col-4">
        <label class="form-label">Category</label>
        <select class="form-select" name="category_id" id="category_id">
            <option value="">Select category</option>
            @foreach ($categories as $category)
                <option value="{{ $category->id }}">{{ $category->category_name }}</option>
            @endforeach
        </select>
    </div>
    <div class="col-4">
        <label class="form-label">Unit</label>
        <select class="form-select" name="unit_id" id="unit_id">
            <option value="">Select unit</option>
            @foreach ($units as $unit)
                <option value="{{ $unit->id }}">{{ $unit->unit_name }}</option>
            @endforeach
        </select>
    </div>
    <div class="col-4">
        <label class="form-label">Cost Price</label>
        <input type="text" class="form-control" name="cost_price" id="cost_price" placeholder="Enter cost price">
        <span class="invalid-feedback" data-error-for="cost_price"></span>
    </div>
    <div class="col-4">
        <label class="form-label">Selling Price</label>
        <input type="text" class="form-control" name="selling_price" id="selling_price"
            placeholder="Enter selling price">
        <span class="invalid-feedback" data-error-for="selling_price"></span>
    </div>
    <div class="col-4">
        <label class="form-label">Stock Quantity</label>
        <input type="text" class="form-control" name="stock_quantity" id="stock_quantity"
            placeholder="Enter stock quantity">
        <span class="invalid-feedback" data-error-for="stock_quantity"></span>
    </div>
    <div class="col-4">
        <label class="form-label">Reorder Level</label>
        <input type="text" class="form-control" name="reorder_level" id="reorder_level"
            placeholder="Enter reorder level">
        <span class="invalid-feedback" data-error-for="reorder_level"></span>
    </div>
    <div class="col-4">
        <label class="form-label">Image</label>
        <input type="file" class="form-control" name="image" id="image" placeholder="Enter image">
        <span class="invalid-feedback" data-error-for="image"></span>
    </div>
    <div class="col-4">
        <label class="form-label">Status</label>
        <select class="form-select" name="status" id="status">
            <option value="1">Active</option>
            <option value="0">Inactive</option>
        </select>
    </div>
</div>
