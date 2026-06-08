<div class="alert alert-danger d-none" role="alert" data-form-alert></div>
<div class="row g-3">
    <input type="hidden" name="unit_id" id="unit_id">
    <div class="col-12">
        <label class="form-label">Unit Name</label>
        <input type="text" class="form-control" name="unit_name" id="unit_name" placeholder="Enter unit name">
        <span class="invalid-feedback" data-error-for="unit_name"></span>
    </div>
    <div class="col-12">
        <label class="form-label">Description</label>
        <textarea class="form-control" name="description" id="description" placeholder="Enter description"></textarea>
        <span class="invalid-feedback" data-error-for="description"></span>
    </div>
    <div class="col-12">
        <label class="form-label">Status</label>
        <select class="form-select" name="status" id="status">
            <option value="1">Active</option>
            <option value="0">Inactive</option>
        </select>
    </div>
</div>
