function showResult(element, message, type) {

    element.textContent = message;
    element.className = "result";

    if (type) {
        element.classList.add(type);
    }

}


// PERCENTAGE CALCULATOR

const percentageButton = document.getElementById("percentageButton");

if (percentageButton) {

    percentageButton.addEventListener("click", function () {

        const obtained = Number(document.getElementById("obtainedMarks").value);
        const maximum = Number(document.getElementById("maximumMarks").value);

        const result = document.getElementById("percentageResult");

        if (
            document.getElementById("obtainedMarks").value.trim() === "" ||
            document.getElementById("maximumMarks").value.trim() === ""
        ) {
            showResult(result, "Please enter both marks.", "error");
            return;
        }

        if (
            !Number.isFinite(obtained) ||
            !Number.isFinite(maximum) ||
            maximum <= 0 ||
            obtained < 0 ||
            obtained > maximum
        ) {
            showResult(result, "Enter valid marks.", "error");
            return;
        }

        const percentage = (obtained / maximum) * 100;

        showResult(
            result,
            `Your Percentage: ${percentage.toFixed(2)}%`,
            "success"
        );

    });

}


// GPA CALCULATOR

const gpaSubjects = document.getElementById("gpaSubjects");

const addSubjectButton = document.getElementById("addSubjectButton");

if (addSubjectButton) {

    addSubjectButton.addEventListener("click", function () {

        const number =
            gpaSubjects.querySelectorAll(".subject-row").length + 1;

        const row = document.createElement("div");

        row.className = "subject-row";

        row.innerHTML = `
            <div>
                <label>Subject ${number} Grade Point</label>
                <input type="number" class="grade-point"
                       placeholder="Example: 9" min="0" max="10">
            </div>

            <div>
                <label>Subject ${number} Credit</label>
                <input type="number" class="subject-credit"
                       placeholder="Example: 4" min="0.01">

                <button type="button"
                        class="secondary-button remove-button">
                    Remove Subject
                </button>
            </div>
        `;

        gpaSubjects.appendChild(row);

    });

    gpaSubjects.addEventListener("click", function (event) {

        if (event.target.classList.contains("remove-button")) {
            event.target.closest(".subject-row").remove();
        }

    });

}


const gpaButton = document.getElementById("gpaButton");

if (gpaButton) {

    gpaButton.addEventListener("click", function () {

        const grades = [...document.querySelectorAll(".grade-point")];

        const credits = [...document.querySelectorAll(".subject-credit")];

        const result = document.getElementById("gpaResult");

        let totalPoints = 0;
        let totalCredits = 0;

        for (let i = 0; i < grades.length; i++) {

            if (grades[i].value.trim() === "" ||
                credits[i].value.trim() === "") {

                showResult(result, "Please enter all subject details.", "error");
                return;
            }

            const grade = Number(grades[i].value);
            const credit = Number(credits[i].value);

            if (
                !Number.isFinite(grade) ||
                !Number.isFinite(credit) ||
                grade < 0 ||
                grade > 10 ||
                credit <= 0
            ) {
                showResult(result, "Enter valid grade points and credits.", "error");
                return;
            }

            totalPoints += grade * credit;
            totalCredits += credit;

        }

        const gpa = totalPoints / totalCredits;

        showResult(
            result,
            `Your GPA: ${gpa.toFixed(2)} / 10`,
            "success"
        );

    });

}


// CGPA CALCULATOR

const cgpaSemesters = document.getElementById("cgpaSemesters");

const addSemesterButton = document.getElementById("addSemesterButton");

if (addSemesterButton) {

    addSemesterButton.addEventListener("click", function () {

        const number =
            cgpaSemesters.querySelectorAll(".subject-row").length + 1;

        const row = document.createElement("div");

        row.className = "subject-row";

        row.innerHTML = `
            <div>
                <label>Semester ${number} GPA</label>
                <input type="number" class="semester-gpa"
                       placeholder="Example: 8.5" min="0" max="10">
            </div>

            <div>
                <label>Semester ${number} Credits</label>
                <input type="number" class="semester-credit"
                       placeholder="Example: 20" min="0.01">

                <button type="button"
                        class="secondary-button remove-button">
                    Remove Semester
                </button>
            </div>
        `;

        cgpaSemesters.appendChild(row);

    });

    cgpaSemesters.addEventListener("click", function (event) {

        if (event.target.classList.contains("remove-button")) {
            event.target.closest(".subject-row").remove();
        }

    });

}


const cgpaButton = document.getElementById("cgpaButton");

if (cgpaButton) {

    cgpaButton.addEventListener("click", function () {

        const gpas = [...document.querySelectorAll(".semester-gpa")];

        const credits = [...document.querySelectorAll(".semester-credit")];

        const result = document.getElementById("cgpaResult");

        let totalPoints = 0;
        let totalCredits = 0;

        for (let i = 0; i < gpas.length; i++) {

            if (gpas[i].value.trim() === "" ||
                credits[i].value.trim() === "") {

                showResult(result, "Please enter all semester details.", "error");
                return;
            }

            const gpa = Number(gpas[i].value);
            const credit = Number(credits[i].value);

            if (
                !Number.isFinite(gpa) ||
                !Number.isFinite(credit) ||
                gpa < 0 ||
                gpa > 10 ||
                credit <= 0
            ) {
                showResult(result, "Enter valid GPA and credits.", "error");
                return;
            }

            totalPoints += gpa * credit;
            totalCredits += credit;

        }

        const cgpa = totalPoints / totalCredits;

        showResult(
            result,
            `Your CGPA: ${cgpa.toFixed(2)} / 10`,
            "success"
        );

    });

}


// DARK MODE

const themeButton = document.getElementById("themeButton");

if (themeButton) {

    themeButton.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        const dark =
            document.body.classList.contains("dark-mode");

        themeButton.textContent = dark ? "☀️" : "🌙";

    });

}