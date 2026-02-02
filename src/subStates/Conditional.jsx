function Conditional() {
  
//   const a = 3;
//   let comp;
//   if (a == 1) {
//     comp = <One/>
//   } else if (a == 2) {
//     comp = <Two/>;
//   } else {
//     comp = <Three/>;
//   };
// }
// return comp;


let a = true;
//let ocmp = a ? <One/> : <Two/>

return (
  <div>
    {a && <One/>}
  </div>
)
}


export default Conditional;