/* Otjiwaṋa Radio – Listener message form */
(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const choiceView=$("choiceView"), formView=$("formView"), form=$("listenerForm");
  const songFields=$("songFields"), dedicationFields=$("dedicationFields"), announcementFields=$("announcementFields");
  const songTitle=$("songTitle"), recipient=$("recipient"), announcementTitle=$("announcementTitle");
  const messageText=$("messageText"), feedback=$("formFeedback");
  const types={
    message:{label:"General message",heading:"Your message",description:"Share a thought, greeting or message with Otjiwaṋa Radio.",placeholder:"Write your message here…"},
    request:{label:"Music request",heading:"Request a song",description:"Tell us which song you would like to hear. Requests are subject to the station's music and programming schedule.",placeholder:"Add a short note for the presenter (optional)…"},
    dedication:{label:"Dedication",heading:"Send a dedication",description:"Tell us who the dedication is for and add your greeting.",placeholder:"Write your dedication or greeting…"},
    announcement:{label:"Community announcement",heading:"Your community announcement",description:"Share a useful community notice. The station team will review it before publication or broadcast.",placeholder:"Write the announcement details…"}
  };
  function showForm(type){
    const item=types[type]; if(!item)return;
    // First hide all optional groups; then reveal only the group for this choice.
    songFields.hidden=type!=="request";
    dedicationFields.hidden=type!=="dedication";
    announcementFields.hidden=type!=="announcement";
    songTitle.required=type==="request";
    recipient.required=type==="dedication";
    announcementTitle.required=type==="announcement";
    $("selectedLabel").textContent=item.label;
    $("formHeading").textContent=item.heading;
    $("formDescription").textContent=item.description;
    messageText.placeholder=item.placeholder;
    $("messageType").value=type;
    choiceView.hidden=true; formView.hidden=false;
    feedback.textContent=""; feedback.className="feedback";
    $("formHeading").setAttribute("tabindex","-1"); $("formHeading").focus();
  }
  document.querySelectorAll(".choice").forEach(button=>button.addEventListener("click",()=>showForm(button.dataset.type)));
  $("changeType").addEventListener("click",()=>{
    formView.hidden=true; choiceView.hidden=false; feedback.textContent="";
    choiceView.querySelector(".choice").focus();
  });
  messageText.addEventListener("input",()=>{$("characterCount").textContent=`${messageText.value.length} / 600`;});
  form.addEventListener("submit",event=>{
    event.preventDefault(); feedback.textContent=""; feedback.className="feedback";
    if(!form.reportValidity()){feedback.textContent="Please complete the required fields.";feedback.classList.add("error");return;}
    const data=new FormData(form);
    if(String(data.get("website_check")||"").trim()){feedback.textContent="Your submission could not be accepted.";feedback.classList.add("error");return;}
    const submission={
      type:data.get("messageType"), displayName:String(data.get("displayName")||"").trim(),
      songTitle:String(data.get("songTitle")||"").trim(), artist:String(data.get("artist")||"").trim(),
      recipient:String(data.get("recipient")||"").trim(), dedicationSong:String(data.get("dedicationSong")||"").trim(),
      announcementTitle:String(data.get("announcementTitle")||"").trim(), announcementDate:data.get("announcementDate")||"",
      announcementLocation:String(data.get("announcementLocation")||"").trim(),
      message:String(data.get("messageText")||"").trim(), contactEmail:String(data.get("contactEmail")||"").trim()
    };
    // Prototype only: POST to a secured Worker endpoint after server-side validation,
    // Turnstile verification, rate limiting and duplicate detection are implemented.
    console.info("Listener message form prototype:",submission);
    feedback.textContent="Thank you! This form is ready to connect to the station's submission service. Your message has not yet been sent.";
    feedback.classList.add("success");
  });
})();
