
const firebaseConfig = {
  apiKey: "AIzaSyAsymxDyB7MGZPGIs14GI_tcAWoJXI67j4",
  authDomain: "smit-form-9fe75.firebaseapp.com",
  projectId: "smit-form-9fe75",
  storageBucket: "smit-form-9fe75.firebasestorage.app",
  messagingSenderId: "400657496843",
  appId: "1:400657496843:web:eecf36736e877e6c65c00e"
};


const app = firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

function previewImage(input){
    const uploadBox = input.parentElement;
    if(input.files && input.files[0]){
    const reader = new FileReader();

    reader.onload = function(e){
    const existingPreview = uploadBox.querySelector('.preview-image');
        if (existingPreview){
            existingPreview.remove();
        }

        const img = document.createElement('img');
        img.src = e.target.result;
        img.classList.add('preview-image');
        uploadBox.appendChild(img);

        const uploadText = uploadBox.querySelector('p');
        if (uploadText) {
            uploadText.style.display = 'none';
        }
    }
    reader.readAsDataURL(input.files[0]);
    }
}

document.querySelector('form').addEventListener('submit', function(e){
    e.preventDefault();

    const studentData = {
        fullName: document.getElementById('name').value,
        fatherName: document.getElementById('fname').value,
        cnic: document.getElementById('cnic').value,
        fatherCnic: document.getElementById('fcnic').value,
        dateOfBirth: document.getElementById('dob').value,
        country: document.getElementById('country').value,
        city: document.getElementById('city').value,
        course: document.getElementById('course').value,
        gender: document.getElementById('gender').value,
        computerProficiency: document.getElementById('cproficiency').value,
        address: document.getElementById('address').value,
        qualification: document.getElementById('qualification').value,
        hasLaptop: document.getElementById('laptop').value,
        registrationDate: new Date()
    };

    db.collection('students').add(studentData)
    .then(() => {
        alert("✅ Registration Succesfull!");
        document.querySelector('form').reset();

        const uploadBox = document.querySelector('.upload-box');
        const preview = uploadBox.querySelector('.preview-image');
        const text = uploadBox.querySelector('p');
        if (preview) preview.remove();
        if (text) text.style.display = 'block';
    })
    .catch((error) => {
        alert('❌ Registration Failed! please try again.');
        console.error('Error:', error);
    });
});


