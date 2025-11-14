
function signup(userName) {
    let users = ["pavan", "kiran", "sai", "teja"];

    if (users.includes(userName)) {
        return "User Already Registered, Please Login";
    } else {
        users.push(userName);
        return "Signup Successful, Please Login";
    }
}

console.log(signup("pavan"));   
console.log(signup("john"));    