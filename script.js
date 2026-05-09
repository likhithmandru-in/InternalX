function showTheory() {
  document.getElementById("theorySection").style.display = "block";
  document.getElementById("labSection").style.display = "none";
}

function showLab() {
  document.getElementById("theorySection").style.display = "none";
  document.getElementById("labSection").style.display = "block";
}

function calculateTheory() {

  let t1 = parseFloat(document.getElementById("t1").value) || 0;
  let t2 = parseFloat(document.getElementById("t2").value) || 0;
  let t3 = parseFloat(document.getElementById("t3").value) || 0;

  let assignment = parseFloat(document.getElementById("assignment").value) || 0;
  let attendance = parseFloat(document.getElementById("attendance").value) || 0;

  let totalTest = t1 + t2 + t3;

  let internalExam = (totalTest / 90) * 30;

  let totalInternal = internalExam + assignment + attendance;

  let percentage = (totalInternal / 40) * 100;

  document.getElementById("theoryResult").innerHTML = `
    <b>Internal Exam Marks:</b> ${internalExam.toFixed(2)} / 30 <br>
    <b>Total Internal:</b> ${totalInternal.toFixed(2)} / 40 <br>
    <b>Percentage:</b> ${percentage.toFixed(2)}%
  `;
}

function calculateLab() {

  let t1 = parseFloat(document.getElementById("lt1").value) || 0;
  let t2 = parseFloat(document.getElementById("lt2").value) || 0;
  let t3 = parseFloat(document.getElementById("lt3").value) || 0;

  let labInternal = parseFloat(document.getElementById("labInternal").value) || 0;
  let assignment = parseFloat(document.getElementById("labAssignment").value) || 0;
  let attendance = parseFloat(document.getElementById("labAttendance").value) || 0;

  let totalTest = t1 + t2 + t3;

  let testConverted = (totalTest / 90) * 10;

  let totalInternal = testConverted + labInternal + assignment + attendance;

  let percentage = (totalInternal / 40) * 100;

  document.getElementById("labResult").innerHTML = `
    <b>Mid/Test Marks:</b> ${testConverted.toFixed(2)} / 10 <br>
    <b>Total Internal:</b> ${totalInternal.toFixed(2)} / 40 <br>
    <b>Percentage:</b> ${percentage.toFixed(2)}%
  `;
}
