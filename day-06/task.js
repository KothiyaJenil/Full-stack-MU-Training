function authorization(username, password, otp) {
  return new Promise((resolve, reject) => {
    console.log("please login");

    setTimeout(() => {
      console.log("username: " + username + "\npassword: " + password);
      console.log("please enter otp");
      
    }, 2000)

    if (username === "admin" && password === "pass123") {

      setTimeout(() => {
        console.log("opt: " + otp);
        if (otp === 123456) {
          resolve("login successful");
        }
        else {
          reject("invalid otp")
        }
      }, 3000)
    }

  })
}


authorization("admin", "pass123", 12346).then((msg) => console.log(msg)).catch((err) => console.log(err));
