//  ДАННЫЕ (общие для всех функций)
const grades = [
    { name: "Макар",     score: 85 },
    { name: "Денис",     score: 92 },
    { name: "Анна",      score: 78 },
    { name: "Даша",      score: 88 },
    { name: "Студент_X", score: 45 }
];
// Массив объектов — каждый студент это объект {}
// name — имя, score — балл (поля объекта)


//  ФУНКЦИЯ 1: Средний балл 
function calculateAverage(data) {
// data — параметр: принимаем массив студентов

    let sum = 0;
    // sum — накопитель суммы, начинаем с 0

    for (let student of data) {
    // for...of — перебираем каждого студента

        sum += student.score;
        // student.score — берём поле score у текущего студента
        // += добавляем к сумме
    }

    return sum / data.length;
    // data.length — количество студентов в массиве
    // делим сумму на количество = средний балл
}


//  ФУНКЦИЯ 2: Лучший студент 
function findTopStudent(data) {

    let top = data[0];
    // берём первого студента как отправную точку
    // data[0] — первый элемент массива (индексы с 0)

    for (let student of data) {
        if (student.score > top.score) {
        // если у текущего балл выше чем у "лидера"

            top = student;
            // этот студент теперь лидер
        }
    }

    return top.name;
    // возвращаем только имя победителя
}


//  ФУНКЦИЯ 3: Список должников 
function filterFailed(data, passScore) {
// passScore — проходной балл (передаём как параметр)

    let failed = [];

    for (let student of data) {
        if (student.score < passScore) {
        // если балл ниже проходного

            failed.push(student.name);
            // добавляем имя в список "двоечников"
        }
    }

    return failed;
}


//  ФУНКЦИЯ 4: Буквенные оценки
function addLetterGrade(data) {

    for (let student of data) {

        if (student.score >= 90) {
            student.letter = "A";
            // добавляем новое поле letter прямо в объект
        } else if (student.score >= 75) {
            student.letter = "B";
            // else if — "иначе если" (второе условие)
        } else {
            student.letter = "C";
            // else — "во всех остальных случаях"
        }
    }

    return data;
}


//  ИТОГОВЫЙ ВЫВОД (собирает тимлид)
console.log("Средний балл:", calculateAverage(grades));
console.log("Лучший студент:", findTopStudent(grades));
console.log("Должники:", filterFailed(grades, 60));
console.log("С буквенными оценками:", addLetterGrade(grades));