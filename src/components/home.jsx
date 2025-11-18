import React from 'react'
import './home.css'
function Home() {
  return (
    <>
    <div className="container">

<div className="header">
   <p>Charan's Practice  HTML & CSS</p>
    <h1 className="did">Hello!!, Welcome to the  Website</h1>
</div>
</div>
<p className="explain"> The Site Showcases what i've learned and Practiced so far Let's Review the Learning Topics</p>

    <div className="main">
<div className="topics">
    <ul>
        <h2>Topics Covered:</h2>
        <li>HTML </li>
        <li>CSS</li>
        <li>JavaScript</li>
        
    </ul>
<div className="pic">
    <img src="data:image/webp;base64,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" alt=""/>
</div>
</div>
    </div>
    
<h2>Main Concepts</h2>
<div className="concepts">
<div className="box">
   
<pre>
    <h3>HTML ELEMENTS</h3>
Learn to structure<br/>content with headings,<br/>paragraphs,lists,etc..
</pre>
<a href="http://127.0.0.1:5500/page2.html" target="_blank">
 <button>learn more</button></a>
</div>
<div className="box">
<pre>
    <h3>CSS</h3>
Understand Selectors<br/>properties and how<br/>to style elements<br/>and more..
</pre>
<a href="http://127.0.0.1:5500/page3.html" target="_blank">
<button>learn more</button></a>
</div>
<div className="box">
<pre>
    <h3>JavaScript Basics</h3>
Explore the DOM<br/>and add interactivity<br/>with events
</pre>
<a href="http://127.0.0.1:5500/page4.html" target="_blank">
<button>learn more</button></a>
</div>

</div >
<a href="https://i.imgflip.com/1sgfb0.jpg" target="_blank">
<button className="btn">Explore more</button></a>


<a href="http://127.0.0.1:5500/startpage.html">
<button className="btn back">Back</button></a>



</> 
  )
}

export default Home