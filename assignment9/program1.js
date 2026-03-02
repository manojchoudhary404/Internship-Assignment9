// let, const, var – Scope Difference

function scopeExample() {
    var a = "I am var";
    let b = "I am let";
    const c = "I am const";
  
    if (true) {
      var a = "var is function scoped";
      let b = "let is block scoped";
      const c = "const is block scoped";
  
      console.log(a); // var is function scoped
      console.log(b); // let is block scoped
      console.log(c); // const is block scoped
    }
  
    console.log(a); // var is function scoped (changed)
    console.log(b); // I am let (original value)
    console.log(c); // I am const (original value)
  }