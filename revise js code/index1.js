let name = {
    firstname: "Sejal",
    lastname: "Gupta",
    
}

let printFullname = function(hometown, state) {
        console.log(this.firstname + ' ' + this.lastname + " from " + hometown + ", " + state);
    }



printFullname.call(name, "Orai", "Uttar Pradesh");


let name2 = {
    firstname: "Sittu",
    lastname: "Gupta",

}


printFullname.call(name2, "Orai", "Uttar Pradesh");



printFullname.apply(name2, ["Orai", "Uttar Pradesh"]);


let printMyname = printFullname.bind(name2, "Orai", "Uttar Pradesh");
console.log(printMyname)
printMyname();