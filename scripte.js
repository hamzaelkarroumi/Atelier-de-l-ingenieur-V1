const form = document.getElementById("registrationForm");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = form.fullName.value;
    const email = form.email.value;
    const dateOfBirth = form.dob.value;
    const phoneNumber = form.phone.value;
    const gender = form.gender.value;
    const skillsNodes = document.querySelectorAll('input[name="skills"]:checked');
    const skillsArray = Array.from(skillsNodes).map(node => node.value);
    const skills = skillsArray.join(', '); // Ex: "html, css, js"
    const studentId = form.studentId.value;
    const cycle = form.elements['cycle'].value;
    const department = form.department.value;
    const professor = form.professor.value;
    const satisfaction = form.satisfaction.value;
    const additionalNotes = form.additionalNotes.value;

    const tableHTML = `
        <h2>Résumé de l'inscription</h2>
        <table class="styled-table">
            <thead>
                <tr style="background-color: #0f4c75; color: white;">
                    <th>Nom Complet</th>
                    <th>Email</th>
                    <th>Date de Naissance</th>
                    <th>Téléphone</th>
                    <th>Genre</th>
                    <th>ID Étudiant</th>
                    <th>Cycle</th>
                    <th>Département</th>
                    <th>Compétences</th>
                    <th>Professeur</th>
                    <th>satification</th>
                    <th>additionalNotes</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>${name}</td>
                    <td>${email}</td>
                    <td>${dateOfBirth}</td>
                    <td>${phoneNumber}</td>
                    <td>${gender}</td>
                    <td>${studentId}</td>
                    <td>${cycle}</td>
                    <td>${department}</td>
                    <td>${skills}</td>
                    <td>${professor}</td>
                    <td>${satisfaction}</td>
                    <td>${additionalNotes}</td>
                </tr>
            </tbody>
        </table>
    `;

    const resultContainer = document.getElementById('result-container');
    resultContainer.innerHTML = '';
    resultContainer.innerHTML = tableHTML;

    form.reset();
});

//******************************************************** */

const professorSelect = document.getElementById("professor");

const fixedProfessor = "Hassan-Farsi";

professorSelect.addEventListener("change", function () {
    alert("Seriously 😐 you can’t change this professor.");
    professorSelect.value = fixedProfessor;
});

//******************************************************** */

const photoInput = document.getElementById("photo");
const photoPreview = document.getElementById("photoPreview");

photoInput.addEventListener("change", function () {
    const file = photoInput.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please upload an image file.");
        photoInput.value = "";
        photoPreview.style.display = "none";
        return;
    }

    const reader = new FileReader();

    reader.onload = function (e) {
        photoPreview.src = e.target.result;
        photoPreview.style.display = "block";
    };

    reader.readAsDataURL(file);
});

