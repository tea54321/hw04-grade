// grade.js - ქულის შეფასება 0-დან 100-მდე (ხუთივე სატესტო ქულით)
const scores = [0, 50, 51, 91, 100];

for (let i = 0; i < scores.length; i++) {
  const score = scores[i];
  let grade;

  // 1. if / else if / else ჯაჭვი უმაღლესიდან უდაბლესისკენ
  if (score >= 91) {
    grade = "A";
  } else if (score >= 81) {
    grade = "B";
  } else if (score >= 71) {
    grade = "C";
  } else if (score >= 61) {
    grade = "D";
  } else if (score >= 51) {
    grade = "E";
  } else {
    grade = "F";
  }

  // 2. ternary ოპერატორი (გამსვლელი ქულა 51)
  const status = score >= 51 ? "passed" : "not passed";

  console.log(`ქულა: ${score}`);
  console.log(`შეფასება: ${grade}`);
  console.log(`სტატუსი: ${status}`);

  // 3. switch ოპერატორი შეტყობინებისთვის
  switch (grade) {
    case "A":
      console.log("შესანიშნავი შედეგია!");
      break;
    case "B":
      console.log("ძალიან კარგი შედეგია!");
      break;
    case "C":
      console.log("კარგი შედეგია!");
      break;
    case "D":
      console.log("დამაკმაყოფილებელია.");
      break;
    case "E":
      console.log("საკმარისია ჩასაბარებლად.");
      break;
    case "F":
      console.log("სამწუხაროდ, ჩაიჭერი. სცადე თავიდან.");
      break;
    default:
      console.log("არასწორი შეფასება.");
  }

  console.log("--------------------");
  }