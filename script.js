const form = document.getElementById('ticket-form');
const dropArea = document.getElementById('drop-area');
const fileInput = document.getElementById('file-input');
const uploadedImage = document.getElementById('uploaded-image');
const messageAction = document.getElementById('message-action');
const fileAction = document.getElementById('file-action');
const changeImage = document.getElementById('change-image');
const uploadHint = document.getElementById('upload-hint');
const removeImage = document.getElementById('remove-image');

const textInputs = document.querySelectorAll('.required');

const formData = {
    image: '',
    name: '',
    email: '',
    githubusername: ''
};

function validateTextInputs() {
    let isValid = true;

    textInputs.forEach(input => {
        const hint = input.nextElementSibling;

        if (input.value.trim() === '') {  // Fixed `ariaValueMax`
            input.classList.add('error');
            hint.classList.add('error');
            isValid = false;
        } else {
            input.classList.remove('error');
            hint.classList.remove('error');
        }
    });

    return isValid;
}

function validateFile(input, hint) {
    const file = input.files[0];
    let isValid = true;

    if (!file) {
        hint.classList.add('error');
        hint.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 16 16">
              <path stroke="#f57261" stroke-linecap="round" stroke-linejoin="round"
                d="M2 8a6 6 0 1 0 12 0A6 6 0 0 0 2 8Z" />
              <path fill="#f57261" d="M8.004 10.462V7.596ZM8 5.57v-.042Z" />
              <path stroke="#f57261" stroke-linecap="round" stroke-linejoin="round"
                d="M8.004 10.462V7.596M8 5.569v-.042" />
            </svg> Please upload an image`;
        isValid = false;
    } else {
        const validTypes = ['image/jpeg', 'image/png'];
        const maxSize = 500 * 1024;

        if (!validTypes.includes(file.type)) {
            hint.classList.add('error');
            hint.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 16 16">
              <path stroke="#f57261" stroke-linecap="round" stroke-linejoin="round"
                d="M2 8a6 6 0 1 0 12 0A6 6 0 0 0 2 8Z" />
              <path fill="#f57261" d="M8.004 10.462V7.596ZM8 5.57v-.042Z" />
              <path stroke="#f57261" stroke-linecap="round" stroke-linejoin="round"
                d="M8.004 10.462V7.596M8 5.569v-.042" />
            </svg> Invalid file type! Upload JPG or PNG`;
            input.value = '';
            isValid = false;
        } else if (file.size > maxSize) {
            hint.classList.add('error');
            hint.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 16 16">
              <path stroke="#f57261" stroke-linecap="round" stroke-linejoin="round"
                d="M2 8a6 6 0 1 0 12 0A6 6 0 0 0 2 8Z" />
              <path fill="#f57261" d="M8.004 10.462V7.596ZM8 5.57v-.042Z" />
              <path stroke="#f57261" stroke-linecap="round" stroke-linejoin="round"
                d="M8.004 10.462V7.596M8 5.569v-.042" />
            </svg> File size too large! Max: 500KB`;
            input.value = '';
            isValid = false;
        } else {
            hint.classList.remove('error');
            hint.innerHTML = `<img src="images/icon-info.svg" alt=""> Upload your photo (JPG or PNG, Max size: 500KB)`;
            displayUploadImage(file);
        }
    }

    return isValid;
}

function displayUploadImage(file) {
    const reader = new FileReader();

    reader.onload = e => {
        uploadedImage.src = e.target.result; // Fixed `results` to `result`
        fileAction.classList.add('show');
        messageAction.classList.add('hide');
    };

    reader.readAsDataURL(file);
}

function resetUploadImage() {
    const defaultUploadIcon = `images/icon-upload.svg`;

    fileInput.value = '';
    uploadedImage.src = defaultUploadIcon; // Fixed function call mistake
    messageAction.classList.remove('hide');
    fileAction.classList.remove('show'); // Fixed variable name
    uploadHint.classList.remove('error');
    uploadHint.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 16 16">
    <path stroke="#f57261" stroke-linecap="round" stroke-linejoin="round"
      d="M2 8a6 6 0 1 0 12 0A6 6 0 0 0 2 8Z" />
    <path fill="#f57261" d="M8.004 10.462V7.596ZM8 5.57v-.042Z" />
    <path stroke="#f57261" stroke-linecap="round" stroke-linejoin="round"
      d="M8.004 10.462V7.596M8 5.569v-.042" />
  </svg>`;
}

function storeAndDisplayFormData() {
    formData.image = uploadedImage.src;
    formData.name = document.getElementById('full-name').value.trim();
    formData.email = document.getElementById('email').value.trim();
    formData.githubusername = document.getElementById('github').value.trim(); // Fixed assignment

    document.getElementById('header-name').textContent = formData.name;
    document.getElementById('display-name').textContent = formData.name;
    document.getElementById('display-email').textContent = formData.email;
    document.getElementById('display-github').textContent = formData.githubusername;
    document.getElementById('display-image').src = formData.image;
}

dropArea.addEventListener('click', () => {
    fileInput.click();
});

dropArea.addEventListener('dragover', (e) => {
    e.preventDefault();
});

dropArea.addEventListener('drop', (e) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        fileInput.files = files;
        validateFile(fileInput, uploadHint);
    }
});

fileInput.addEventListener('change', () => {
    validateFile(fileInput, uploadHint);
});

removeImage.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    resetUploadImage(); // Fixed function call
});

changeImage.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    fileInput.click();
});

form.addEventListener('submit', e => {
    e.preventDefault();

    const isTextValid = validateTextInputs();
    const isFileValid = validateFile(fileInput, uploadHint); // Fixed function call

    if (isTextValid && isFileValid) {
        storeAndDisplayFormData();
        document.getElementById('form-content').classList.add('hide');
        document.getElementById('display-data').style.display = 'block';
    }
});
