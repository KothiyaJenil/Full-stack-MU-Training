let container = document.querySelector('#table');

//* using promise
// fetch('https://jsonplaceholder.typicode.com/todos')
//   .then((response) => response.json())
//   .then((data) => data.map((curVal) => {
//     console.log(curVal);
//     container.innerHTML += `
//       <p>User Id: <span class="user-id">${curVal.userId}</span></p>
//       <p>Title: <span class="title" style="font-weight: bold;">${curVal.title}</span></p>
//       <p>Completed: <span class="completed">${curVal.completed}</span></p>
//       <hr/>
//     `
//   }))
//   .catch((err) => console.log(err))


//* using async await
(async function () {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');

    const data = await response.json();

    data.map((curVal) => {
      container.innerHTML += `
      <tr>
        <td>${curVal.id}</td>
        <td>${curVal.name}</td>
        <td>${curVal.email}</td>
      </tr>
      `
    })
  } catch (error) {
    console.log(error);

  }
})();
