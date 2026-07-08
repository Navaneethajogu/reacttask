// export default function App() {
//   return (
//     <h1 className="text-3xl font-bold underline bg-red-500">
//       Hello world!
//     </h1>
//   )
// }
// this is a arrow function ( when we usearrow function create aconst variable and assing the function to it)) 
// const Welcome = () => {
//   return <h1>Welcome to the App</h1>;
// };
// export default Welcome;

// this is a event handler normal function
// function ClickExample() {

//   function handleClick() {
//     alert("Button Clicked!");
//   }

//   return (
//     <button onClick={handleClick}>
//       Click Me
//     </button>
//   );
// }
// export default ClickExample;
// const ClickExample = () => {

//   const handleClick = () => {
//     alert("Button Clicked!");
//   };

//   return (
//     <button onClick={handleClick}>
//       Click Me button
//     </button>
//   );
// };
// export default ClickExample;


////////////////////////////////////////////////
// function ClickExample() {// this is a event handler arrow function
// const handleClick = () => {
// alert("Button clicked!");
// };
// return <button onClick={handleClick}>Click </button>;
// }
// export default ClickExample;
// ///////////////////////////////////////////////////////////////////////////

// function ClickExample() { //this is a event handler inline function
//   return (
//     <button onClick={function () {
//       alert("Button Clicked!");
//     }}>
//       Click Me
//     </button>
//   );
// }
// export default ClickExample;

///////////////////////////////////////////////////////////

// function ClickExample() {//this is a event handler inline arrow function
//   return (
//     <button onClick={() => {
//       alert("Button Clicked!");
//     }}>
//       Click Me
//     </button>
//   );
// }

// export default ClickExample;




/////////////////////////////////////////////////////////
// function UserStatus({ isLoggedIn }) {   // this is a conditional rendering(if,else)
// if (isLoggedIn) return <h2>Welcome Back!</h2>;
// else return <h2>Please Login!</h2>;
// }
// export default UserStatus;


////////////////////////////////////////////////////////////

// function UserStatus({ isLoggedIn }) {          //this is conditional rendering usingternary operater
// return <h2>{isLoggedIn ? "Welcome Back!" : "Please Login"}</h2>;
// }
// export default UserStatus;

//////////////////////////////////////////////////////////////

function Notification({ hasMessage }) {    //this is conditional rendering using logical && operater
return (
<div>
<h2>Dashboard</h2>
{hasMessage && <p>You have new notifications!</p>}
</div>
);
}
export default Notification;





/////////////////////////////////////////////////////
