
let students = [
    { name: "Aarav", marks: 85, class: "CSE", address: "Dehradun" },
    { name: "Vivaan", marks: 78, class: "ECE", address: "Haridwar" },
    { name: "Aditya", marks: 92, class: "CSE", address: "Rishikesh" },
    { name: "Arjun", marks: 67, class: "ME", address: "Delhi" },
    { name: "Krishna", marks: 88, class: "IT", address: "Noida" },
    { name: "Ishaan", marks: 73, class: "CSE", address: "Pauri" },
    { name: "Reyansh", marks: 95, class: "ECE", address: "Dehradun" },
    { name: "Ayaan", marks: 81, class: "IT", address: "Meerut" },
    { name: "Kabir", marks: 69, class: "ME", address: "Roorkee" },
    { name: "Rohan", marks: 90, class: "CSE", address: "Lucknow" },
    { name: "Ananya", marks: 87, class: "ECE", address: "Jaipur" },
    { name: "Priya", marks: 76, class: "IT", address: "Mumbai" },
    { name: "Sneha", marks: 94, class: "CSE", address: "Pune" },
    { name: "Aditi", marks: 72, class: "ME", address: "Chandigarh" },
    { name: "Kavya", marks: 83, class: "ECE", address: "Shimla" },
    { name: "Neha", marks: 65, class: "IT", address: "Agra" },
    { name: "Rahul", marks: 89, class: "CSE", address: "Gurugram" },
    { name: "Karan", marks: 79, class: "ME", address: "Bhopal" },
    { name: "Simran", marks: 91, class: "ECE", address: "Amritsar" },
    { name: "Ankit", marks: 74, class: "CSE", address: "Almora" }
];

const results = students.map(data => `
        <ul>
            <li>Name: ${data.name}</li>
            <li>Marks: ${data.marks}</li>
            <li>Class: ${data.class}</li>
            <li>Address: ${data.address}</li>
        </ul>`
)
const div = document.getElementById("container");
div.innerHTML = results.join("")


document.querySelector("#submit").addEventListener("click",()=>{
    console.log("Button clicked")
    searchBox = document.querySelector("#SearchData")
    const query = searchBox.value
    // const query = "a"
    const regex = new RegExp(query, "i");
    const result = students.filter(data => regex.test(data.name));
    const results = result.map(data => `
        <ul>
            <li>Name: ${data.name}</li>
            <li>Marks: ${data.marks}</li>
            <li>Class: ${data.class}</li>
            <li>Address: ${data.address}</li>
        </ul>
    `);
    div.innerHTML = results.join("")
})
