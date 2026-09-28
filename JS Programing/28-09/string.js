let str = 'abcbd'
let str1 = "abcd"
let str2 = `a
b
c
d`

console.log(str.length);

console.log(str[0]);
console.log(str.charAt(-1));
console.log(str.at(-1));

console.log(str.indexOf("b"));
console.log(str.lastIndexOf("b"));
console.log(str.includes('b'));

console.log(str.startsWith('a'));
console.log(str.endsWith('bd'));

console.log(str.slice(-3));

console.log(str.charCodeAt(0));
console.log(str.codePointAt(0));
console.log(str.concat(' ', str1));
console.log(str.localeCompare(str1));
console.log(str.match(/b/g));
console.log([...str.matchAll(/b/g)]);
console.log('\u00F1'.normalize('NFD'));
console.log(str.padStart(8, '*'));
console.log(str.padEnd(8, '*'));
console.log('ha'.repeat(3));
console.log(str.replace('b', 'x'));
console.log(str.replaceAll('b', 'x'));
console.log(str.search(/b/));
console.log(str.split(''));
console.log(str.substring(1, 3));
console.log(str.substr(1, 3));

let spaced = '  JavaScript  ';
console.log(spaced.toLowerCase());
console.log(spaced.toUpperCase());
console.log(spaced.toLocaleLowerCase());
console.log(spaced.toLocaleUpperCase());
console.log(spaced.trim());
console.log(spaced.trimStart());
console.log(spaced.trimEnd());
console.log(spaced.toString());
console.log(spaced.valueOf());
console.log('\uD800'.isWellFormed());
console.log('\uD800'.toWellFormed());

console.log(String.fromCharCode(65, 66));
console.log(String.fromCodePoint(0x1F600));
console.log(String.raw`line1\nline2`);

