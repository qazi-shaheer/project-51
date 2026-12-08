
// Save data
localStorage.setItem("name", "shaheer");
localStorage.setItem("age", "21");

// Get data
console.log(localStorage.getItem("name"));
console.log(localStorage.getItem("age"));

// Remove one item
localStorage.removeItem("age");

// Clear all data
localStorage.clear();