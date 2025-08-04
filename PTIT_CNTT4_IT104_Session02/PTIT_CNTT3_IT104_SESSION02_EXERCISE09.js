const getStudentSummary = (student) => {
    const { name, age, listMonhoc } = student;

    const totalScore = listMonhoc.reduce((sum, subject) => sum + subject.score, 0);
    const avgScore = (totalScore / listMonhoc.length).toFixed(2);

    let rank = "";
    if (avgScore >= 8.5) rank = "Học sinh giỏi";
    else if (avgScore >= 7) rank = "Học sinh khá";
    else if (avgScore >= 5) rank = "Học sinh trung bình";
    else rank = "Học sinh yếu";

    const sortedSubjects = [...listMonhoc].sort((a, b) => b.score - a.score);
    const best = sortedSubjects[0];
    const weakest = sortedSubjects[sortedSubjects.length - 1];

    return `
  ${name} is ${age} years old.
  Average score: ${avgScore} → ${rank}
  Best subject: ${best.subject} (${best.score})
  Weakest subject: ${weakest.subject} (${weakest.score})
    `.trim();
};

const student = {
    name: "Dev",
    age: 20,
    listMonhoc: [
        { subject: "Math", score: 9 },
        { subject: "English", score: 7.5 },
        { subject: "Physics", score: 6 },
        { subject: "Literature", score: 8.5 }
    ]
};

console.log(getStudentSummary(student));
  