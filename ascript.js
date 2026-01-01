/*
fetch("https://jsonplaceholder.typicode.com/todos")
  .then((res) => res.json())
  .then((data) => console.log(data));

//console.log(fetch("https://jsonplaceholder.typicode.com/todos"));

/// Js is sync langunage

*/

async function getdata() {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos");
  const data = await res.json();
  console.log(data);
}

getdata();
