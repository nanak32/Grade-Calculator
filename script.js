const form = document.getElementById('gradeForm');
const resultDiv = document.getElementById('result');

function getGrade(score) {
  if (score >= 80) return 'A1';
  else if (score >= 70) return 'B2';
  else if (score >= 65) return 'B3';
  else if (score >= 60) return 'C4';
  else if (score >= 55) return 'C5';
  else if (score >= 50) return 'C6';
  else if (score >= 45) return 'D7';
  else if (score >= 40) return 'E8';
  else return 'F9';

}

form.addEventListener('submit', function(event) {
  event.preventDefault();

  let MathScore = Number(document.getElementById('Mathematics').value);
  let EnglishScore = Number(document.getElementById('English').value);
  let ScienceScore = Number(document.getElementById('Science').value);
  let SocialStudiesScore = Number(document.getElementById('SocialStudies').value);
  let ElectiveIctScore = Number(document.getElementById('ElectiveICT').value);
  let ElectiveMathematicsScore = Number(document.getElementById('ElectiveMathematics').value);
  let ElectivePhysicsScore = Number(document.getElementById('ElectivePhysics').value);
  let ElectiveBiologyScore = Number(document.getElementById('ElectiveBiology').value);

  //Calculating Grades
  const MathGrade = getGrade(MathScore);
  const EnglishGrade = getGrade(EnglishScore);
  const ScienceGrade = getGrade(ScienceScore);
  const SocialStudiesGrade = getGrade(SocialStudiesScore);
  const ElectiveIctGrade = getGrade(ElectiveIctScore);
  const ElectiveMathematicsGrade = getGrade(ElectiveMathematicsScore);
  const ElectivePhysicsGrade = getGrade(ElectivePhysicsScore);
  const ElectiveBiologyGrade = getGrade(ElectiveBiologyScore);

  //Creating Table
  const table = `
  <table>
    <tr>
      <th>Subject</th>
      <th>Score</th>
      <th>Grade</th>
    </tr>
    <tr>
      <td>Mathematics</td>
      <td>${MathScore}</td>
      <td>${MathGrade}</td>
    </tr>
    <tr>
      <td>English</td>
      <td>${EnglishScore}</td>
      <td>${EnglishGrade}</td>
    </tr>
    <tr>
      <td>Science</td>
      <td>${ScienceScore}</td>
      <td>${ScienceGrade}</td>
    </tr>
    <tr>
      <td>Social Studies</td>
      <td>${SocialStudiesScore}</td>
      <td>${SocialStudiesGrade}</td>
    </tr>
    <tr>
      <td>Elective ICT</td>
      <td>${ElectiveIctScore}</td>
      <td>${ElectiveIctGrade}</td>
    </tr>
    <tr>
      <td>Elective Mathematics</td>
      <td>${ElectiveMathematicsScore}</td>
      <td>${ElectiveMathematicsGrade}</td>
    </tr>
    <tr>
      <td>Elective Physics</td>
      <td>${ElectivePhysicsScore}</td>
      <td>${ElectivePhysicsGrade}</td>
    </tr>
    <tr>
      <td>Elective Biology</td>
      <td>${ElectiveBiologyScore}</td>
      <td>${ElectiveBiologyGrade}</td>
    </tr>
  </table>
  `;

  resultDiv.innerHTML = table;
});