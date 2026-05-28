import React, { useState } from 'react'


export default function TextForm(props) {
  const handleUpClick = () => {   
      // console.log("UpperCase was clicked" + text);
      let newText = text.toUpperCase();
      setText(newText);
      props.showAlert("Converted to uppercase!", "success");
    }

     const handlelowClick = () => {   
      // console.log("LowerCase was clicked" + text);  
      let newText = text.toLowerCase();
      setText(newText);
      props.showAlert("Converted to lowercase!", "success");
    }

    const handleclearClick = () => {
      let newText = '';
      setText(newText);
      props.showAlert("Text cleared!", "success");
    }

  const handleonchange = (event) => {
    // console.log("On change");
    setText(event.target.value);  
    props.showAlert("Text changed!", "success");
  }

  const handleCopy = () => {
    // console.log("I am copy");
    var text = document.getElementById("myBox");
    text.select();
    navigator.clipboard.writeText(text.value);
    props.showAlert("Text copied to clipboard!", "success");
  } 

    const handleExtraSpaces = () => {
      let newText = text.split(/[ ]+/);
      setText(newText.join(" "))
      props.showAlert("Extra spaces removed!", "success");
    }

    const handleCapitalize = () => {
      let newText = text.split(" ");  
      newText = newText.map((word) => {
        return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
      })
      setText(newText.join(" "));
      props.showAlert("Text capitalized!", "success"); 
    }

  const [text, setText] = useState("Enter text here");
  // Text("New text"); // Wrong way to change the state
  // setText("New text"); // Correct way to change the state
   return ( 
    <>
    <div className="container" style={{color: props.mode === 'dark' ? 'white' : '#042743'}}>
        <h1>{props.heading}</h1>
        <div className="mb-3">
            <textarea className="form-control" value={text} onChange={handleonchange} style={{backgroundColor: props.mode === 'dark' ? 'grey' : 'white', color: props.mode === 'dark' ? 'white' : '#042743'}} id="myBox" rows="8"></textarea>
        </div>
        <button className="btn btn-primary mx-2" onClick={handleUpClick}> Convert to UpperCase</button>
        <button className="btn btn-primary mx-2" onClick={handlelowClick}> Convert to LowerCase</button>
        <button className="btn btn-primary mx-2" onClick={handleclearClick}> Clear Text</button>
        <button className="btn btn-primary mx-2" onClick={handleCopy}> Copy Text</button>
        <button className="btn btn-primary mx-2" onClick={handleExtraSpaces}> Remove Extra Spaces</button>
        <button className="btn btn-primary mx-2" onClick={handleCapitalize}> Capitalize Text</button>

    </div>
    <div className="container my-3" style={{color: props.mode === 'dark' ? 'white' : '#042743'}}>  
        <h2>Your text summary</h2>
        <p>{text.split(" ").length} words and {text.length} characters</p>
        <p>{0.008 * text.split(" ").length} minutes read</p>
        <h2>Preview</h2>
        <p>{text.length > 0 ? text : "Enter something in the textbox above to preview it here"}</p>
    </div>
    </>
  )
}
