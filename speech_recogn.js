var SpeechRecognition = SpeechRecognition || webkitSpeechRecognition;
var SpeechRecognitionEvent =
  SpeechRecognitionEvent || webkitSpeechRecognitionEvent;

const recognition = new SpeechRecognition();
recognition.continuous = false;
recognition.lang = "en-US";
recognition.interimResults = false;
recognition.maxAlternatives = 1;

//Looking for a button
const startVRBtnId = "startVRButton";
let startVRBtn = "";

window.addEventListener("load", function(){
	
	startVRBtn = document.querySelector("#" + startVRBtnId);

	if(startVRBtn != null){
		startVRBtn.onclick = function () {
		recognition.start();
		console.log("Ready to receive a color command.");
		};
	}
	else{
		console.log("Didn't find");
	}
});


recognition.onresult = function (event) {
  const order = event.results[0][0].transcript.trim()
        .toLowerCase()
        .replace(/[.,!?;:]+$/g, "");
  
  console.log(order);
  console.log("Confidence: " + event.results[0][0].confidence);
};



recognition.onspeechend = function () {
  recognition.stop();
};

recognition.onnomatch = function (event) {
  diagnostic.textContent = "I didn't recognise that...";
};

recognition.onerror = function (event) {
  diagnostic.textContent = "Error occurred in recognition: " + event.error;
};
