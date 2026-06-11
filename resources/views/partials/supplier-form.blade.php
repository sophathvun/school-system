<input type="hidden" id="supplier_id">

<div class="alert alert-danger d-none" data-form-alert></div>

<div class="mb-3">
    <label class="form-label">Supplier Name</label>
    <div class="input-icon">
        <span class="input-icon-addon">
            <i class="ti ti-building-store"></i>
        </span>
        <input type="text" name="supplier_name" class="form-control">
    </div>
    <div class="invalid-feedback" data-error-for="supplier_name"></div>
</div>

<div class="mb-3">
    <label class="form-label">Contact Person</label>
    <div class="input-icon">
        <span class="input-icon-addon">
            <i class="ti ti-user"></i>
        </span>
        <input type="text" name="contact_person" class="form-control">
    </div>
    <div class="invalid-feedback" data-error-for="contact_person"></div>
</div>

<div class="mb-3">
    <label class="form-label">Phone</label>
    <div class="input-icon">
        <span class="input-icon-addon">
            <i class="ti ti-phone"></i>
        </span>
        <input type="text" name="phone" class="form-control">
    </div>
    <div class="invalid-feedback" data-error-for="phone"></div>
</div>

<div class="mb-3">
    <label class="form-label">Address</label>
    <div class="input-icon">
        <span class="input-icon-addon">
            <i class="ti ti-map-pin"></i>
        </span>
        <textarea name="address" class="form-control" rows="3"></textarea>
    </div>
    <div class="invalid-feedback" data-error-for="address"></div>
</div>

<div class="mb-3">
    <label class="form-label">Status</label>
    <div class="input-icon">
        <span class="input-icon-addon">
            <i class="ti ti-toggle-left"></i>
        </span>
        <select name="status" class="form-control">
            <option value="1">Active</option>
            <option value="0">Inactive</option>
        </select>
    </div>
    <div class="invalid-feedback" data-error-for="status"></div>
</div>