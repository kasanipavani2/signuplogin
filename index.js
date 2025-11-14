function login(userName, password) {
    let users = ["pavan", "kiran", "sai", "teja"];

    if (!users.includes(userName)) {
        return "User Not Found, Please Signup";
    }

    if (password !== "Emp@123") {
        return "Wrong Password....";
    }

    return "Login Successful...";
}

console.log(login("pavan", "Emp@123")); 
console.log(login("john", "Emp@123"));  
console.log(login("sai", "12345"));     
