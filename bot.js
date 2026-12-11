console.log("Hi there");
console.log("I am excited to talk to you");
let bot;
bot = "teacherBot";
let botLocation = "the universe";
console.log("Allow me to introduce myself.");
let botIntroduction = "My name is " + bot + ".";
console.log(botIntroduction);
let botLocationSentence = "I live in " + botLocation + ".";
console.log(botLocationSentence);
bot = "professorBot";
let nicknameIntroduction = "My nickname is " + bot + ".";
console.log(nicknameIntroduction);
bot = "awesomeTeacherBot";
let newNicknameGreeting =
  "I love my nickname but I wish people would call me " + bot + ".";
console.log(newNicknameGreeting);
let favoriteSubject = "Computer Science";
let favoriteSubjectSentence = "My favorite subject is " + favoriteSubject + ".";
console.log(favoriteSubjectSentence);
console.log("Well, it was nice to talk to you. Have a nice day!");

console.log("--- template literals ---");
console.log(`My name is ${bot}.`);
console.log(`I live in ${botLocation}.`);
console.log(`My nickname is ${bot}.`);
console.log(`I love my nickname but I wish people would call me ${bot}.`);
console.log(`My favorite subject is ${favoriteSubject}.`);

// ზემოთ დაბეჭდილისგან განსხვავდება მე-7 და მე-10 ნაბიჯების შესაბამისი ახალი ხაზები:
// 7-ე ნაბიჯის ხაზი ადრე ბეჭდავდა My name is teacherBot ახლა კი დაბეჭდავს My name is awesomeTeacherBot
// 10-ე ნაბიჯის ხაზი ადრე ბეჭდავდა My nickname is professorBot ახლა კი დაბეჭდა My nickname is awesomeTeacherBot
// მიზეზი ისაა რომ bot ცვლადს let-ით გამოვუცხადეთ და კოდის წერის დროს მისი მნიშვნელობა რამდენჯერმე შევცვალეთ
// ჯერ professorBot-ზე და შემდეგ awesomeTeacherBot-ზე ამიტომ ახლა bot ბოლო ჩანაწერს იყენებს
// დანარჩენი სამი ხაზი (8,12,14) ტექსტობრივად იგივეს დაბეჭდავს რადგან არ შეგვიცვლია
// botLocation-the universe და favoriteSubject-Computer Science
// ხოლო მე-12 ნაბიჯის დროს bot-ს უკვე სახელ ქვია