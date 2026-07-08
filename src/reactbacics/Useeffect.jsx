// import {useState, useEffect } from "react";
// function MountExample() {//this is useEffect hook for mountin phase of  class componen life cycle
// useEffect(() => {
// console.log("Component Mounted!");
// }, []); // Empty array → run only once
// return <h2>Mounting Example — Open Console</h2>;
// }
// export default MountExample;


/////////////////////////////////////////////////////


// function UpdateExample() {//this is useEffect hook for updating phase of class component life cycle
// const [count, setCount] = useState(0);
// useEffect(() => {
// console.log("Count updated:", count);
// }, [count]); // Runs whenever `count` changes
// return (
// <div>
// <h2>Count: {count}</h2>
// <button onClick={() => setCount(count + 1)}>Increment</button>
// </div>
// );
// }
// export default UpdateExample;


//////////////////////////////////////////////////
// import { useState, useEffect } from "react";
// function FetchUsers() {
// const [users, setUsers] = useState([]);
// useEffect(() => {
// fetch("https://jsonplaceholder.typicode.com/users")
// .then((res) => res.json())
// .then((data) => setUsers(data))
// .catch((err) => console.error("Error fetching data:", err));
// }, []); // Run once on mount
// return (
// <div>
// <h2>👥 Users List</h2>
// <ul>
// {users.map((u) => (
// <li key={u.id}>{u.name}</li>
// ))}
// </ul>
// </div>
// );
// }
// export default FetchUsers;
///////////////////////////////////////////////////////////////
import { useState, useEffect } from "react";
import axios from "axios";
function FetchWithAxios() {
const [posts, setPosts] = useState([]);
useEffect(() => {
axios
.get("https://jsonplaceholder.typicode.com/posts")
.then((res) => setPosts(res.data))
.catch((err) => console.error("Error:", err));
}, []);
return (
<div>
<h2>📰 Posts</h2>
{posts.slice(0, 5).map((p) => (
<p key={p.id}>{p.title}</p>
))}
</div>
);
}
export default FetchWithAxios;