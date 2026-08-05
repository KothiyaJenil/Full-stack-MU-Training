function downloadFile() {
  return new Promise((resolve, reject) => {
    console.log("downloading file...");

    setTimeout(() => {
      resolve("file downloaded");
    }, 3000)
  })
}


downloadFile().then((message) => {
  console.log(message);
  
})
