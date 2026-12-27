const students = 23;
const roomSize = 4;
const totalDays = 45;

let leftOverStudents = students % roomSize;
let fullRooms = (students - leftOverStudents) / roomSize;
let isEven = students % 2 === 0 ? "true" : "false";
let unevenDays = totalDays % 7;
let numberOfWeeks = (totalDays - unevenDays) / 7;

console.log (`
    სრული ოთახი: ${fullRooms}
    დარჩა: ${leftOverStudents}
    ზუსტად ნაწილდება: ${isEven}
    კვირა: ${numberOfWeeks}
    დამატებითი დღე: ${unevenDays}`);