let count = 1

let interval = setInterval(() => {
  console.log(count++)
  setTimeout(() => { clearInterval(interval) }, 10000);
}, 1000);
