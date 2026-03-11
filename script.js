const notescontainer= document.querySelector(".notes");
const createbtn= document.querySelector(".btn");
let notes= document.querySelector(".input-box");

 function showNotes(){
        notescontainer.innerHTML=localStorage.getItem("notes")
    }
  showNotes();


    function updateStore(){
        localStorage.setItem("notes", notescontainer.innerHTML)
    }

createbtn.addEventListener("click",()=>{
    let inputbox= document.createElement("p");
    let img= document.createElement("img");
    inputbox.className="input-box";
    inputbox.setAttribute("contenteditable","true");
    img.src="delete.png";
    notescontainer.appendChild(inputbox)
    inputbox.appendChild(img);
})


notescontainer.addEventListener("click",(press)=>{
    if(press.target.tagName==="IMG"){
        press.target.parentElement.remove();
        updateStore();
    }
    else if(press.target.tagName==="P"){                 //check if note was clicked detects typng in notes and save changes
        notes= document.querySelectorAll(".input-box")
        notes.forEach(st => {
            st.onkeyup= function(){
                updateStore();
            }
            
        });
    }
});
document.addEventListener("keydown",event=>{
    if (event.key==="Enter"){
        document.execCommand("insertLineBreak");
        event.preventDefault();
    }
})



//onclick it will create a variable called intput box with a elemt p 
//another element with img tag
//for p element it wil add classname as inputbox
//we will add setattribute that is contenteditable true
//then have img src delete png for created elemnt
//to display it we have append it so we have to display it inside the notes 
//.parentelemnet is something used to while delte also can use closet (thats closet parent elemnet)

//getItem() = read stored data    setItem()= save data 
//Gets saved notes from localStorage
//Displays them when the page loads




// Clicking the button creates a new note (p element)
// An image element is created for delete icon
// "input-box" class is added for styling
// contenteditable = true allows typing
// delete.png is set as image source
// The note is added inside .notes container
// Clicking the image deletes its parent note
// parentElement removes the direct parent
// closest() can also be used to find nearest parent note
