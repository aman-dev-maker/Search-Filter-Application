import { useState } from "react";
import "./index.css";

const names = [
  "Aarav", "Aditya", "Agastya", "Akash", "Amandeep",
  "Amitabh", "Ananya", "Aniket", "Anisha", "Anjali",
  "Ankit", "Annan", "Arjun", "Aryan", "Ashish",
  "Ayesha", "Bhavesh", "Cheeradeep", "Chirag", "Deepak",
  "Deepika", "Dhruv", "Divya", "Farhan", "Gaurav",
  "Harshita", "Himanshu", "Ishaan", "Jaya", "Kabir",
  "Karan", "Kavya", "Komal", "Krishnapriya", "Kunal",
  "Lavanya", "Madhav", "Manisha", "Manpreet", "Meera",
  "Mihir", "Mira", "Mohit", "Mrinal", "Nakul",
  "Namrata", "Neha", "Nidhi", "Nikhil", "Nilesh",
  "Nisha", "Nishant", "Pallavi", "Parth", "Pooja",
  "Prachi", "Pranav", "Preethi", "Priya", "Rahul",
  "Rajeev", "Rajesh", "Ranjit", "Ravi", "Ridhi",
  "Ritika", "Rohan", "Roshni", "Sahil", "Sagnik",
  "Sameer", "Sangeeta", "Sanjay", "Sarika", "Sarthak",
  "Shikha", "Shreya", "Shruti", "Siddharth", "Simran",
  "Sneha", "Soham", "Sourav", "Subham", "Sumit",
  "Sunita", "Supriya", "Sushant", "Tanvi", "Tarun",
  "Uday", "Urvashi", "Varun", "Vibha", "Vikram",
  "Vishal", "Yash", "Yogesh", "Zara", "Zoya"
];


function highlight(name, query) {
  if (!query) return name;
  const idx = name.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return name;

  return (
    <>
      {name.slice(0, idx)}
      <mark className="highlight">
        {name.slice(idx, idx + query.length)}
      </mark>
      {name.slice(idx + query.length)}
    </>
  );
}

function App() {
  const [query, setQuery] = useState("");


  const filteredNames = names.filter((name) =>
    name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="page">
      <div className="card">

        
        <div className="header">
          <span className="icon">🔍</span>
          <h1 className="title">Name Search</h1>
          <p className="subtitle">Filter from the list below</p>
        </div>

       
        <div className="input-wrapper">
          <span className="search-icon">⌕</span>
          <input
            type="text"
            placeholder="Type a name..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="input"
          />
          {query && (
            <button onClick={() => setQuery("")} className="clear-btn">
              ✕
            </button>
          )}
        </div>

        
        <p className="result-count">
          {filteredNames.length} of {names.length} names
          {query && ` matching "${query}"`}
        </p>

        
        <ul className="list">
          {filteredNames.length > 0 ? (
            filteredNames.map((name, index) => (
              <li key={index} className="list-item">
                <span className="avatar">{name[0]}</span>
                <span className="name">{highlight(name, query)}</span>
              </li>
            ))
          ) : (
            <li className="no-result">😕 No names found</li>
          )}
        </ul>

      </div>
    </div>
  );
}

export default App;