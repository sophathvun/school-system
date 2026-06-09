import swal from 'sweetalert2';

export const showToast = (icon, title) => {
    swal.fire({
        toast: true,
        position: "top-end",
        icon: icon,
        title: title,
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
        didOpen: (toast) => {
            toast.onmouseenter = Swal.stopTimer;
            toast.onmouseleave = Swal.resumeTimer;
        }
    });
}

export const showConfirm = async (
    title = "Are you sure?", 
    text = '', 
    confirmText = "Yes"
) => {
    return await swal.fire({
        toast: true,
        title: title,
        text: text,
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: confirmText, 
        cancelButtonText: "No",
        showLoaderOnConfirm: true,
    })
}