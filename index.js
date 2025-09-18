const addButton=document.getElementById("add-book");
const bookTitle=document.getElementById("book-title");
const author=document.getElementById("author");
let container=document.getElementById("container")
addButton.addEventListener("click",()=>{
    const authorName=author.value.trim();
     const bookTit=bookTitle.value.trim();
    
     if (authorName==="" || bookTit===" ") {
        alert("please enter the requird information")
        
     }
     let list=document.getElementById("list");
      let li=document.createElement("li");
      li.setAttribute("id","item")
      let span=document.createElement("span");
      let by=document.createElement("span");
       by.textContent="by"
     
     

      span.textContent=`${bookTit} ${by.textContent} ${authorName} `
    
       
      list.appendChild(li)
      li.appendChild(span);
     

     let deleteBtn=document.createElement("button");
     deleteBtn.textContent="delete";
     deleteBtn.setAttribute("class","deleteButton");
     li.appendChild(deleteBtn)
  
     deleteBtn.addEventListener("click",()=>{
        li.remove()
})

})
