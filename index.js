'use strict';


const student = {
    name: "Amina",
    age: 19,
    contact: {
        email: "amina@example.com",
        phones: ["+201100000000", "+201122233344"]
    },
    favorites: {
        colors: ["red", "green", "blue"],
        books: [
            { title: "Eloquent JavaScript", authors: ["Marijn Haverbeke"] },
            { title: "You Don't Know JS", authors: ["Kyle Simpson"] }
        ]
    }
};

const classroom = {
    courseName: "Intro to JavaScript",
    batches: [
        {
            id: "AUG",
            students: [
                { id: "s1", name: "Amina", scores: [10, 15, 20] },
                { id: "s2", name: "Omar", scores: [12, 18, 17] }
            ]
        },
        {
            id: "SEP",
            students: [
                { id: "s3", name: "Sara", scores: [20, 19, 18] }
            ]
        }
    ],
    materials: ["console", "strings", "arrays", "objects"]
};

// دالة للفصل بين الأقسام
function hr(title) {
    console.log("\n----- " + title + " -----");
}

hr("A) Console basics");


let courseName = classroom.courseName;
console.log(courseName);

console.log(student);

let studentContact = student.contact;
console.log(studentContact);


let phoneCount = student.contact.phones.length;
console.log(phoneCount);

// 5) المادة التالتة
let thirdMaterial = classroom.materials[2];
console.log(thirdMaterial);



hr("B) Strings vs. numbers");

// أمثلة على الجمع بين النصوص والأرقام
console.log(2 + 3);
console.log("2" + 3);
console.log(2 + "3");
console.log("2" + "3");
console.log(2 + 3 + "5");
console.log("5" + 2 + 3);

// جمع رقم ونص
let a = "10";
let b = 5;

let sumNumbers = Number(a) + b;
console.log(sumNumbers);

let concatStrings = a + b;
console.log(concatStrings);



hr("C) Arrays & objects");

// أول رقم موبايل
let firstPhone = student.contact.phones[0];
console.log(firstPhone);

// آخر لون مفضل
let lastColor = student.favorites.colors[student.favorites.colors.length - 1];
console.log(lastColor);

// عنوان الكتاب التاني
let secondBook = student.favorites.books[1].title;
console.log(secondBook);

// اسم الطالب التاني في دفعة AUG
let secondStudent = classroom.batches[0].students[1].name;
console.log(secondStudent);

// إضافة لون جديد
student.favorites.colors.push("purple");
console.log(student.favorites.colors);



hr("D) Deeply nested access");

// أول مؤلف لأول كتاب
let firstAuthor = student.favorites.books[0].authors[0];
console.log(firstAuthor);

// الدرجة التانية لعمر
let omarSecondScore = classroom.batches[0].students[1].scores[1];
console.log(omarSecondScore);



hr("E) String methods");

// عبارة للتجربة
let phrase = "  JavaScript is Fun and Powerful!  ";

// إزالة المسافات
let trimmedPhrase = phrase.trim();
console.log(trimmedPhrase);

// تحويل لحروف كبيرة وصغيرة
console.log(phrase.toUpperCase());
console.log(phrase.toLowerCase());

// استبدال كلمة
let replacedPhrase = phrase.replace("Fun", "Awesome");
console.log(replacedPhrase);

// تقسيم CSV
let csv = "Amina,19,amina@example.com";
let csvSplit = csv.split(",");
console.log(csvSplit);



hr("F) Small challenge (Bonus)");

// بيانات الطلاب في AUG
let s1 = classroom.batches[0].students[0];
let s2 = classroom.batches[0].students[1];

// عرض النتيجة
console.log(s1.name + " — last score: " + s1.scores[s1.scores.length - 1] + " — contains 'a'? " + s1.name.toLowerCase().includes("a"));
console.log(s2.name + " — last score: " + s2.scores[s2.scores.length - 1] + " — contains 'a'? " + s2.name.toLowerCase().includes("a"));
