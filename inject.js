function postAttendeeList(attendees, sheetName, timestamp, action) {
    fetch('https://script.google.com/macros/s/AKfycbzvpCU4pFayAjzH_0frj_HPZjc4LzNVofIsmYX-BSW0gozO9ikMDi0aKnX6wWNxDyqP/exec', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      mode: 'no-cors',
      body: JSON.stringify({
        attendees: attendees,
        sheetName: sheetName,
        timestamp: timestamp,
        action: action || ' '
      })
    })
    .then(data => {
        console.log("Sent to Google Sheets", data);
    })
    .catch(err => {
        console.error(err);}
    );
};



function getAttendees(participants) {
    if (!participants || !participants.childNodes) {
      alert("Open People Button to get list of all attendees!");
    } else {
      const attendees = [...participants.childNodes].filter(participant => {
        return !participant.innerText.includes('Notetaker');
      }).map(attendee => attendee.innerText.split("\n")[0]);

      const timestamps = attendees.map(attendee => {
        new Date.now();
      })
  
      const today = new Date();
      const sheetName = `${today.getMonth() + 1} ${today.getDate()} ${today.getFullYear()}`;
  
      postAttendeeList(attendees, sheetName, timestamps);
    }
  };

function main(){
    const particpantsInRecording = document.querySelectorAll('[aria-label="Participants"]')[0];
    
    getAttendees(particpantsInRecording);

    const config = { attributes: true, childList: true, subtree: true };

    const callback = (mutationList, observer) => {
        if(mutationList[0].type === "childList"){
            if(mutationList[0].removedNodes.length){
                console.log(mutationList[0].removedNodes[0].ariaLabel); 
                console.log(Date.now());
                postAttendeeList(attendees, sheetName, 'remove');
            }
            else if(mutationList[0].addedNodes.length){
                console.log(mutationList[0].addedNodes[0].ariaLabel); 
                postAttendeeList(attendees, sheetName, 'add');
            }
        }
    };
    
    // Create an observer instance linked to the callback function
    const observer = new MutationObserver(callback);
    
    // Start observing the target node for configured mutations
    observer.observe(particpantsInRecording, config);

};

main();