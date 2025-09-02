function convertCGPA() {
    var name = document.getElementById("name_input").value.trim();
    var PRN = document.getElementById("PRN_input").value.trim();
    var cgpaInput = document.getElementById("cgpa_input").value.trim();
    var errorMsg = document.getElementById("error_msg");

    // Input validation
    if (name === "") {
        errorMsg.innerHTML = "Enter valid Name";
        return;
    }
    if (PRN === "") {
        errorMsg.innerHTML = "Enter valid PRN";
        return;
    }
    if (cgpaInput === "" || isNaN(cgpaInput)) {
        errorMsg.innerHTML = "Enter valid CGPA (between 0 & 10)";
        return;
    }

    var cgpa = parseFloat(cgpaInput);
    if (cgpa < 0 || cgpa > 10) {
        errorMsg.innerHTML = "Enter valid CGPA (between 0 & 10)";
        return;
    }

    // Clear previous errors
    errorMsg.innerHTML = "";

    // Conversion Logic (as per SPPU Circular)
    let grade, per, cls;

    if (cgpa < 4.00) {
        grade = "F";
        per = "NA";
    } else if (cgpa <= 4.24) {
        grade = "P";
        per = (20 * cgpa - 40).toFixed(2);
    } else if (cgpa <= 5.49) {
        grade = "C";
        per = (4 * cgpa + 28).toFixed(2);
    } else if (cgpa <= 6.49) {
        grade = "B";
        per = (5 * cgpa + 22.5).toFixed(2);
    } else if (cgpa <= 7.49) {
        grade = "B+";
        per = (5 * cgpa + 22.5).toFixed(2);
    } else if (cgpa <= 8.49) {
        grade = "A";
        per = (10 * cgpa - 15).toFixed(2);
    } else if (cgpa <= 8.99) {
        grade = "A+";
        per = (20 * cgpa - 100).toFixed(2);
    } else {
        grade = "O";
        per = (20 * cgpa - 100).toFixed(2);
    }

    // Class Determination (standard SPPU-based)
    if (cgpa < 4) cls = "Fail";
    else if (cgpa < 5.5) cls = "Pass";
    else if (cgpa < 6.25) cls = "Second Class";
    else if (cgpa < 6.75) cls = "Higher Second Class";
    else if (cgpa < 7.75) cls = "First Class";
    else cls = "First Class with Distinction";

    // Show result
    document.getElementById("op_cgpa").innerHTML = cgpa;
    document.getElementById("op_grade").innerHTML = grade;
    document.getElementById("op_per").innerHTML = per;
    document.getElementById("op_class").innerHTML = cls;
}

// ENTER key triggers conversion
document.getElementById("cgpa_input").addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        event.preventDefault();
        convertCGPA();
    }
});

// EXPORT to Excel
function exportTableToExcel(tableID) {
    var name = document.getElementById("name_input").value;
    var PRN = document.getElementById("PRN_input").value;
    var cgpa = document.getElementById("cgpa_input").value;

    // Validate CGPA before exporting
    if (cgpa === "" || isNaN(cgpa) || cgpa < 0 || cgpa > 10) {
        document.getElementById("error_msg").innerHTML = "Enter valid CGPA (i.e. between 0 & 10)";
        return;
    }

    // Reset error
    document.getElementById("error_msg").innerHTML = "";

    var dataType = 'application/vnd.ms-excel';
    var tableSelect = document.getElementById(tableID);
    var tableHTML = tableSelect.outerHTML.replace(/ /g, '%20');

    // Add Name and PRN rows
    var nameRow = "<tr><td>Name</td><td>" + name + "</td></tr>";
    var prnRow = "<tr><td>PRN</td><td>" + PRN + "</td></tr>";
    tableHTML = tableHTML.replace("</table>", nameRow + prnRow + "</table>");

    var filename = 'cgpa_result.xls';
    var downloadLink = document.createElement("a");
    document.body.appendChild(downloadLink);

    if (navigator.msSaveOrOpenBlob) {
        var blob = new Blob(['\ufeff', tableHTML], { type: dataType });
        navigator.msSaveOrOpenBlob(blob, filename);
    } else {
        downloadLink.href = 'data:' + dataType + ', ' + tableHTML;
        downloadLink.download = filename;
        downloadLink.click();
    }
}
