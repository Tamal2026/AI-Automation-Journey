function takeOrder(next) {
  setTimeout(() => {
    console.log("অর্ডার নিলাম");
    next();        
  }, 1000);
}

