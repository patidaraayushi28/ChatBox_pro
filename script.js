function sendMessage(){
     let userInput=document.getElementById("user-input").value
 if(userInput.trim()===""){
    return ;
 } else{
    showMessage(userInput,"user");
    getBotReply(userInput);
    document.getElementById("user-input").value = ""; 
 }
}
   document.getElementById("user-input").addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        sendMessage();
    }
});

  

function showMessage(message,sender){
   
   let chatBox=document.querySelector(".chat-box");
    
    let newDiv= document.createElement("div")
       newDiv.textContent=message;
        newDiv.className=sender;
        chatBox.appendChild(newDiv);
        chatBox.scrollTop=chatBox.scrollHeight;

    
   
}
function getBotReply(userMessage){
     let message= userMessage.toLowerCase();
     let reply="";
     if(message.includes("library")||message.includes("library timeing")){
        reply="Library timing:8AM to 7PM";

     }else if (message.includes("event")) {
        reply="Today's event : Tech Talk at 2PM.";

     }else if(message.includes("canteen")||message.includes("menu of canteen")){
        reply="Cantenn menu : Dal Bati";

     }
     else if(message.includes("hod")|| message.includes("who is the HOD of Computer science")){
          reply="hod:  DR.Vaishanavi Prajapati is the hod of Computer Sceince";
     }
     else if(message.includes("holiday")||message.includes("collage closed")){
         reply = "collage closed: Yes, tomorrow is ganesh chaturti . College will remain closed.";
     }
      else if ( message.includes("fees") || message.includes("payment")
  ) {
    reply = "payment:Fees can be paid online before 30th August.";
  } 
   else if (message.includes("placement") || message.includes("companies") || message.includes("drive")
  ) {
    reply = " palcement companies drive:Next placement drive is on 5th September by Infosys and TCS.";
  } 
  else if (message.includes("bus") || message.includes("transport")
  ) {
    reply = "Last college bus leaves at 5:30PM.";
  } 
   else if (message.includes("schedule") ||message.includes("time table") || message.includes("class")
  ) {
    reply = "Your first lecture starts at 9AM. Subjects: Maths, Physics, Computer.";
  } 

     else {
        reply="Sorry,I didn't understand.Please ask something else.";

     }
     showMessage(reply, "bot");  
}

