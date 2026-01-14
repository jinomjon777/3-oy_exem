////////////////////////exem///////////////////////


// 1-masala
// function rearrange(arr) {
//   let Arr = arr.slice()
//   let result = []
//   while (Arr.length > 0) {
//     let max = Math.max(...Arr)
//     let min = Math.min(...Arr)
//     result.push(max)
//     let maxIndex = Arr.indexOf(max)
//     Arr.splice(maxIndex, 1)
//     if (Arr.length > 0) {
//       result.push(min)
//       let minIndex = Arr.indexOf(min)
//       Arr.splice(minIndex, 1)
//     }
//   }
//   return result
// }
// console.log(rearrange([3,1,4,1,5,9,2]))


// 2-masala
// function findUniqueWords(str){
// let Arr=str.split(" ")
// let obj={}
// let result=[]
// for (let i = 0; i < Arr.length; i++) {
//     if(obj[Arr[i]]){
//         obj[Arr[i]]++
//     }else{
//         obj[Arr[i]]=1
//     }
//     if(obj[Arr[i]]===1){
//         result.push(Arr[i])
//     }
// }
// return result
// }
// console.log(findUniqueWords("apple banana apple orenge banana orenge greape"));

// 3-masala
// function findLongestWords(arr){
// let Arr=arr.sort((a,b)=>a.length-b.length)
// return Arr[Arr.length-1]
// }
// console.log(findLongestWords(["apple","banana","grapefruit","kiwi"]));

// 4-masala
// function multiString(str,num){
// let resalt=""
// for (let i = 0; i < num; i++) {
//     resalt+=str
// }
// return resalt
// }
// console.log(multiString("salom",5));

// 5-masala
// function findCommonElements(arr1,arr2){
// let resalt=[]
// for (let i = 0; i < arr1.length; i++) {
//     if(arr2.includes(arr1[i])){
//         resalt.push(arr1[i])
//     }
// }
// return resalt
// }
// console.log(findCommonElements([1,2,3,4,5],[4,5,6,7,8]));

