function takeOrder(next) {
  setTimeout(() => {
    console.log("অর্ডার নিলাম");
    next();        
  }, 1000);
}

takeOrder(() => console.log("রান্না শুরু"));
takeOrder(() => console.log("টাকা নিলাম"));