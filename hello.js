console.log("Jlfjj")
const a =  20
const b = 30
console.log(a+b)

const str = "Akshaya Varshini!"
console.log(str)

const arr =["Swetha",1,2,4,false]
console.log(arr)

for(let i=0;i<arr.length;i++)
{
    console.log(arr[i])
}

arr[1] = 4;
console.log(arr[1])

arr.push("New")
console.log(arr)

arr.pop(arr[0])
console.log(arr)

function example (){
    console.log("I am writing something")
}
const ptag = document.getElementById("ptag")
ptag.innerHTML = "Print Statement"

const input = document.getElementById("input field")
const output = document.getElementById("p1")

input.addEventListener("input",()=>{
    output.textContent = input.value
})
const first = document.createElement("h1")
first.textContent = "some text"
document.body.appendChild(first)

first.remove()
