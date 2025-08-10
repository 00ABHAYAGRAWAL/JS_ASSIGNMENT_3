// Q1. Count Characters 
// You are given a string S, and your task is to return an array B(having a size of 2), where B[0] contains the count of character A (uppercase) in string S and B[1] contains the count of character D (uppercase) in string S. 
// Note: You have to complete countCharacters function. No need to take any input. 

// let str = "AbhaYYYY";
// let B = [0,0];
// for(let i=0; i<str.length;i++){
//     if(str[i] ==='A' ){
//         B[0]++;
//     }
//     else{
//         if(str[i]==='Y'){
//             B[1]++;
//         }
//     }
    
// }
// console.log(B);

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

// Q2. Count the Heads 

// Tina is given a string S which contains the first letter of all the student names in her class. She got a curiosity to check how many people have their names starting from the same alphabet. So given a string S, she decided to write a code that finds out the count of characters that occur more than once in the string. 

// let str2 = "avumaassmsrpgmh";
// let freq = {};
// for(let i = 0; i<str2.length;i++){
//     let char = str2[i];
//     freq[char] =  (freq[char] || 0) + 1;        
//     }
//     let count = 0;
//     for( let key in freq){
//         if(freq[key]>1){
//             count++;
//         }
//     }
//     console.log(count);

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

// Q3. Count the Vowels 
// You are given a string S containing both uppercase and lowercase letters. You need to find out the number of vowels in the given string. 

// let str = "abhAYIsAGooDBoywEb";
// let v = "aeiouAEIOU";
// let count = 0;
// for(let i = 0; i<str.length;i++){
//     if(v.includes(str[i])){
//         count++;
//     };
// };
// console.log(count);

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

// Q4. Concatenate the Strings 
// You are given two strings S1 and S2 (containing both uppercase and lowercase letters), You need to retrun a string which is the concatenation of both the given strings.  

// let str1 = "Abhay";
// let str2 = "Agrawal";
// console.log(str1+" "+str2);

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

// Q5. Find Length 
// You are given a string S, and your task is to return the length of the string S. 

// let str = "abhayisafullstack";
// console.log(str.length);

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

// Q6. Find the Winner 
// You are given a string S consisting of two letters A and D,where each character represent the winner of N games played between Aditya and Danish, where letter A represents the win of Aditya and letter D represents the win of Danish. You need to find out the that which player wins the maximum number of games or there is a draw between them. 

// let s = "aaaaaaddadadada";
// let a = 0;
// let d = 0;
// for(let i = 0; i<s.length;i++){
//     if(s[i] === 'a'){
//          a++;
//     }
//     else{
//         d++;
//     }
// }
// console.log(a);
// console.log(d);

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

// Q7. Join Strings 
// You are given two strings S and P, and your task is to concatenate them and return the concatenated string. 

// let s = "abhay";
// let p = 'agrawal';
// console.log(s.concat(p));

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

// Q8. Plaindrome Check 
// You are given a string S, Your task is to check wether the given string is a Palindrome or not. 
// A Palindrome is a string, which turnout same when read in reverse direction. Example: "naman" is a Palindrome. String can contain both upppercase lowercase letters. 

// let s = "naman";
// let reversed = s.split('').reverse().join('');
//     if(s === reversed){
//         console.log("true");
        
//     }
//     else{
//         console.log("false");
        
//     }

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

// Q9. Reverse the String 
// You are given a string S, Your task is to Reverse the string. String can contain both upppercase lowercase letters. Note: You have to 
// complete Reverse_String function. No need to take any input. 

// let s = "abhayfullstack";
// let reversed = "";
// for(let i=s.length-1;i>=0;i--){
//     reversed += s[i];
// }
// console.log(reversed);

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

// Q10. Match the Strings 
// You are given two strings S1 and S2, Your task is to print YES if both strings are same else print NO.

// let s1 = "abhay";
// let s2 = "abhay";
// if(s1 == s2 ){
// console.log("true");
// } else{
//     console.log("false");
    
// }

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

// Q11. String Replace 
// You are given a string S, along with a pattern string and a text string. You need to repalce the pattern string in S to the text string. 

// let s = "abhayisafullstack";
// let pattern = "full";
// let text = "mern";

// let result = s.replace(pattern,text);
// console.log(result);

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

// Q12. Split the String 
// You are given a string S, Your task is to split the string with respect to spaces.

// let str = "abhay";
// console.log(str.split(''));

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

// Q13. Count the Vowels and Consonants 
// You are given a string S containing both uppercase and lowercase letters. You need to find out the number of vowels and the number of consonants in the given string. 

// let str = "AbhAywebDEvFUllstack";
// let vowels = 0;
// let cons = 0;
// vowelschar = "aeiouAEIOU"
// for(let i=0;i<str.length;i++){
//     if(vowelschar.includes(str[i])){
//         vowels++;
//     }
//     else{
//        cons++
//     }
// }
// console.log(vowels);
// console.log(cons);

///////////////////////////////////////////////////////////////////////////////////////
//////////////////                 COMPLETED           //////////////////////

