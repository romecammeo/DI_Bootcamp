// Daily Challenge: Not Bad
const sentence = "The movie is NOT that bad, I like it";
const sentenceLower = sentence.toLowerCase();
const wordNot = sentenceLower.indexOf("not");
const wordBad = sentenceLower.indexOf("bad");

if (wordNot !== -1 && wordBad !== -1 && wordBad > wordNot) {
    console.log(sentence.slice(0, wordNot) + "good" + sentence.slice(wordBad + 3));
} else {
    console.log(sentence);
}
