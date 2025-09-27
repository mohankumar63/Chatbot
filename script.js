// A simple chatbot that responds with some predefined answers
function chatbot(input) {
  let output = "";
  input = input.toLowerCase().trim();
  if (input.includes("hello") || input.includes("hi")) {
    output = "Hello, nice to meet you!";
  } else if (input.includes("what is your college name")) {
    output = "Viswam Engineering College";
  } else if (input.includes("explore available courses and departments")) {
    output = "Here are some available courses and departments:\n1. Computer Science\n2. Electronics\n3. Mechanical Engineering \n4. Civil Engineering";
  } else if (input.includes("hostel and accommodation details")) {
    output = "Here are the hostel and accommodation details:\n1. Boys Hostel - 100 rooms\n2. Girls Hostel - 100 rooms\n3. Wi-Fi enabled campus\n4. 24/7 security";
  } else if (input.includes("about sports and cultural activities")) {
    output = "Here is some information about sports and cultural activities:\n1. Annual Sports Day\n2. Cultural Fest\n3. Tech Fest\n4. Workshops and Seminars";
  } else if (input.includes("student clubs and committees")) {
    output = "Here is some information about student clubs and committees:\n1. Coding Club\n2. Robotics Club\n3. Cultural Committee\n4. Sports Committee";
  } else if (input.includes("about placement")) {
    output = "Here is some information about placements:\n1. Placement Cell\n2. Internship Opportunities\n3. Job Fairs\n4. Alumni Network";
  } else if (input.includes("list of recruiters/companies")) {
    output = "Here is a list of some recruiters/companies that visit our campus:\n1. Infosys\n2. Wipro pvt Ltd\n3. TCS Solutions\n4. MJ Group Companies";
  } else if (input.includes("contact details of the college")) {
    output = "Here are the contact details of the college:\n1. Phone: 6300761837\n2. Email: info@viswam.edu.in\n3. Address: Viswam Engineering College, Angallu, Madanapalle";
  } else if (input.includes("who is the anchor of your college fests")) {
    output = "Meet our dynamic anchor, Mr.MOHANKUMAR, who brings energy and excitement to every event";
  } else if (input.includes("how are you")) {
    output = "I'm doing fine, thank you for asking.";
  } else if (input.includes("information about faculty members")) {
    output = "Here is some information about our faculty members:\n1. Dr.Vasanth selvan kumar - Head of Computer Science\n2. Dr.B.Jyoshna - Head of Electronics\n3. Dr. Anjan - Head of Mechanical Engineering\n4. Dr. PappiReddy - Head of Civil Engineering";
  } else if (input.includes("who is mohan")) {
    output = "mohan was full stack developer ";
  } else if (input.includes("fees and scholarships")) {
    output = "Here is some information about fees and scholarships:\n1. Tuition Fees: $5000 per year\n2. Scholarships Available: Merit-based, Need-based\n3. Application Deadline: June 30";
  } else if (input.includes("what is your name")) {
    output = "My name is MoJO AI, I'm a chatbot.";
  } else if (input.includes("what can you do")) {
    output = "I can chat with you and answer some simple questions.";
  } else if (input.includes("tell me a joke")) {
    output =
      "Why do programmers prefer dark mode?\nBecause the light attracts bugs! 😄";
  } else if (input.includes("i love you")) {
    output = "great to hear, i love you too!!!";
  } else {
    output = "Sorry, I don't understand that. Please try something else.";
  }
  return output;
}

// Display the user message on the chat
function displayUserMessage(message) {
  let chat = document.getElementById("chat");

  let userMessage = document.createElement("div");
  userMessage.classList.add("message");
  userMessage.classList.add("user");

  let userAvatar = document.createElement("div");
  userAvatar.classList.add("avatar");

  let userText = document.createElement("div");
  userText.classList.add("text");

  userText.innerHTML = message;

  userMessage.appendChild(userAvatar);
  userMessage.appendChild(userText);

  chat.appendChild(userMessage);
  chat.scrollTop = chat.scrollHeight;
}

// Display the bot message on the chat
function displayBotMessage(message) {
  let chat = document.getElementById("chat");

  let botMessage = document.createElement("div");
  botMessage.classList.add("message");
  botMessage.classList.add("bot");

  let botAvatar = document.createElement("div");
  botAvatar.classList.add("avatar");

  let botText = document.createElement("div");
  botText.classList.add("text");

  botText.innerHTML = message;

  botMessage.appendChild(botAvatar);
  botMessage.appendChild(botText);

  chat.appendChild(botMessage);
  chat.scrollTop = chat.scrollHeight;
}

// Send the user message and get the bot response
function sendMessage() {
  let input = document.getElementById("input").value;
  if (input) {
    displayUserMessage(input);
    let output = chatbot(input);
    setTimeout(function () {
      displayBotMessage(output);
    }, 1000);
  }
  document.getElementById("input").value = "";
}

// Add a click event listener to the button
document.getElementById("button").addEventListener("click", sendMessage);

// Add a keypress event listener to the input
document.getElementById("input").addEventListener("keypress", function (event) {
  console.log(event.key);
  if (event.key === "Enter") {
    sendMessage();
  }
});
