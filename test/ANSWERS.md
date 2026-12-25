# 107 small questions

Same code, two programs. Asked on 25 December 2026, in the public web demo of jillclimb and in Node 25.2.1 (time zone UTC). Same answer: 70. Different: 37. Different does not always mean wrong: error texts and the last digit are free to differ, and the language standard does not force anybody to support every language.

| | Code | jillclimb | Node |
|---|---|---|---|
| 👀 | `new Date(0).toLocaleDateString('es',{weekday:'long',month:'long',day:'numeric'})` | `Thursday, January 1` | `jueves, 1 de enero` |
| 👀 | `new Date(0).toLocaleDateString('ru',{weekday:'long',month:'long',day:'numeric'})` | `Thursday, January 1` | `четверг, 1 января` |
| 👀 | `new Date(0).toLocaleDateString('pt',{weekday:'long',month:'long'})` | `Thursday, January` | `janeiro quinta-feira` |
| 👀 | `new Date(0).toLocaleDateString('pl',{weekday:'long',month:'long'})` | `Thursday, January` | `styczeń czwartek` |
| 👀 | `new Date(0).toLocaleDateString('tr',{weekday:'long',month:'long'})` | `Thursday, January` | `Ocak Perşembe` |
| 👀 | `new Date(0).toLocaleDateString('nl',{weekday:'long',month:'long'})` | `Thursday, January` | `januari donderdag` |
| 👀 | `new Date(0).toLocaleDateString('sv',{weekday:'long',month:'long'})` | `Thursday, January` | `januari torsdag` |
| 👀 | `new Date(0).toLocaleDateString('el',{weekday:'long',month:'long'})` | `Thursday, January` | `Ιανουαρίου Πέμπτη` |
| 👀 | `new Date(0).toLocaleDateString('vi',{weekday:'long',month:'long'})` | `Thursday, January` | `Tháng 1 Thứ Năm` |
| 👀 | `new Date(0).toLocaleDateString('id',{weekday:'long',month:'long'})` | `Thursday, January` | `Januari Kamis` |
| 👀 | `new Date(0).toLocaleDateString('it',{weekday:'long',month:'long'})` | `giovedì gennaio` | `gennaio giovedì` |
| ✅ | `new Date(0).toLocaleDateString('ko',{weekday:'long',month:'long'})` | `1월 목요일` | `1월 목요일` |
| 👀 | `new Date(0).toLocaleDateString('en-GB')` | `1/1/1970` | `01/01/1970` |
| ✅ | `new Date(0).toLocaleDateString('en-US')` | `1/1/1970` | `1/1/1970` |
| 👀 | `new Date(0).toLocaleDateString('en-CA')` | `1/1/1970` | `1970-01-01` |
| ✅ | `new Date('2026-12-25').getDay()` | `5` | `5` |
| ✅ | `String(new Date('2026-02-31T00:00:00Z').getTime())` | `1772496000000` | `1772496000000` |
| ✅ | `new Date(Date.UTC(2026,1,31)).toISOString()` | `2026-03-03T00:00:00.000Z` | `2026-03-03T00:00:00.000Z` |
| ✅ | `new Date(Date.UTC(2028,1,29)).toISOString().slice(0,10)` | `2028-02-29` | `2028-02-29` |
| ✅ | `new Date(0).toLocaleTimeString('en-US',{timeZone:'Asia/Tokyo'})` | `9:00:00 AM` | `9:00:00 AM` |
| ✅ | `new Date(0).toLocaleTimeString('en-US',{timeZone:'America/New_York'})` | `7:00:00 PM` | `7:00:00 PM` |
| ✅ | `new Date(0).toLocaleDateString('en-u-ca-hebrew')` | `23 Tevet 5730` | `23 Tevet 5730` |
| ✅ | `new Date(0).toLocaleDateString('en-u-ca-chinese')` | `11/24/1969` | `11/24/1969` |
| 👀 | `new Intl.DateTimeFormat('en',{month:'short',day:'numeric'}).formatRange(new Date(0),new Da` | `Jan 1 – 4` | `Jan 1 – 4` |
| 👀 | `new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'}).format(1234.5)` | `€1,234.50` | `1 234,50 €` |
| 👀 | `new Intl.NumberFormat('ru-RU',{style:'currency',currency:'RUB'}).format(1234.5)` | `RUB 1,234.50` | `1 234,50 ₽` |
| ✅ | `new Intl.NumberFormat('ja-JP',{style:'currency',currency:'JPY'}).format(1234)` | `￥1,234` | `￥1,234` |
| ✅ | `new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(1234.5)` | `$1,234.50` | `$1,234.50` |
| ✅ | `new Intl.NumberFormat('pl-PL',{style:'currency',currency:'PLN'}).format(1234.5)` | `1234,50 zł` | `1234,50 zł` |
| ✅ | `new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR'}).format(1234567)` | `₹12,34,567.00` | `₹12,34,567.00` |
| ✅ | `new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(1234.5)` | `R$ 1.234,50` | `R$ 1.234,50` |
| ✅ | `new Intl.NumberFormat('en',{notation:'compact'}).format(1234567)` | `1.2M` | `1.2M` |
| ✅ | `new Intl.NumberFormat('es',{notation:'compact'}).format(1234567)` | `1,2 M` | `1,2 M` |
| ✅ | `new Intl.NumberFormat('de',{style:'percent'}).format(.256)` | `26 %` | `26 %` |
| ✅ | `new Intl.NumberFormat('en',{style:'unit',unit:'kilometer-per-hour'}).format(90)` | `90 km/h` | `90 km/h` |
| ✅ | `0.1+0.2` | `0.30000000000000004` | `0.30000000000000004` |
| ✅ | `(1/3).toFixed(10)` | `0.3333333333` | `0.3333333333` |
| ✅ | `(2n**100n).toString()` | `1267650600228229401496703205376` | `1267650600228229401496703205376` |
| ✅ | `(255).toString(2)` | `11111111` | `11111111` |
| ✅ | `(123456789).toString(36)` | `21i3v9` | `21i3v9` |
| ✅ | `parseInt('42px')+' '+Number('42px')` | `42 NaN` | `42 NaN` |
| ✅ | `Math.sin(1)` | `0.8414709848078965` | `0.8414709848078965` |
| ✅ | `Math.cbrt(2)` | `1.2599210498948732` | `1.2599210498948732` |
| ✅ | `Math.pow(2,0.5)` | `1.4142135623730951` | `1.4142135623730951` |
| ✅ | `Math.exp(1)` | `2.718281828459045` | `2.718281828459045` |
| 👀 | `Math.tan(1.5)` | `14.10141994717172` | `14.101419947171719` |
| 👀 | `Math.hypot(1,2,3)` | `3.7416573867739413` | `3.741657386773941` |
| ✅ | `new Intl.RelativeTimeFormat('en',{numeric:'auto'}).format(-1,'day')` | `yesterday` | `yesterday` |
| ✅ | `new Intl.RelativeTimeFormat('es',{numeric:'auto'}).format(-1,'day')` | `ayer` | `ayer` |
| 👀 | `new Intl.RelativeTimeFormat('ru',{numeric:'auto'}).format(-1,'day')` | `yesterday` | `вчера` |
| ✅ | `new Intl.ListFormat('en').format(['a','b','c'])` | `a, b, and c` | `a, b, and c` |
| ✅ | `new Intl.ListFormat('es').format(['a','b','c'])` | `a, b y c` | `a, b y c` |
| 👀 | `new Intl.ListFormat('ru').format(['a','b','c'])` | `a, b, and c` | `a, b и c` |
| ✅ | `new Intl.DisplayNames('en',{type:'region'}).of('FR')` | `France` | `France` |
| ✅ | `new Intl.DisplayNames('es',{type:'region'}).of('DE')` | `Alemania` | `Alemania` |
| 👀 | `new Intl.DisplayNames('ru',{type:'region'}).of('FR')` | `France` | `Франция` |
| 👀 | `new Intl.DisplayNames('de',{type:'language'}).of('ru')` | `Russian` | `Russisch` |
| ✅ | `new Intl.PluralRules('en',{type:'ordinal'}).select(2)` | `two` | `two` |
| ✅ | `['z','a','ö','å'].sort(new Intl.Collator('sv').compare).join('')` | `azåö` | `azåö` |
| ✅ | `['f10','f9','f1'].sort(new Intl.Collator('en',{numeric:true}).compare).join()` | `f1,f9,f10` | `f1,f9,f10` |
| ✅ | `'👨‍👩‍👧'.length` | `8` | `8` |
| ✅ | `[...new Intl.Segmenter('en',{granularity:'grapheme'}).segment('👨‍👩‍👧a')].length` | `2` | `2` |
| 👀 | `[...new Intl.Segmenter('zh',{granularity:'word'}).segment('我喜欢猫')].map(s=>s.segment).join(` | `我\|喜\|欢\|猫` | `我\|喜欢\|猫` |
| 👀 | `[...new Intl.Segmenter('th',{granularity:'word'}).segment('ฉันรักแมว')].map(s=>s.segment).` | `ฉั\|น\|รั\|ก\|แ\|ม\|ว` | `ฉัน\|รัก\|แมว` |
| ✅ | `'straße'.toUpperCase()` | `STRASSE` | `STRASSE` |
| ✅ | `'i'.toLocaleUpperCase('tr')` | `İ` | `İ` |
| ✅ | `'привет ёж'.toUpperCase()` | `ПРИВЕТ ЁЖ` | `ПРИВЕТ ЁЖ` |
| ✅ | `[...'привет'].reverse().join('')` | `тевирп` | `тевирп` |
| ✅ | `'é'.normalize('NFD').length` | `2` | `2` |
| ✅ | `'a-b-c'.replaceAll('-','+')` | `a+b+c` | `a+b+c` |
| ✅ | `'2026-12-25'.match(/(?<y>\d+)-(?<m>\d+)/).groups.y` | `2026` | `2026` |
| ✅ | `'€42'.match(/(?<=€)\d+/)[0]` | `42` | `42` |
| ✅ | `'hi😀'.match(/\p{Emoji_Presentation}/u)[0]` | `😀` | `😀` |
| ✅ | `'Мир peace'.match(/\p{Script=Cyrillic}+/u)[0]` | `Мир` | `Мир` |
| ✅ | `[]+{}` | `[object Object]` | `[object Object]` |
| ✅ | `('b'+'a'+ +'a'+'a').toLowerCase()` | `banana` | `banana` |
| ✅ | `typeof null` | `object` | `object` |
| ✅ | `NaN===NaN` | `false` | `false` |
| ✅ | `3>2>1` | `false` | `false` |
| ✅ | `Math.max()<Math.min()` | `true` | `true` |
| ✅ | `[10,9,1].sort().join()` | `1,10,9` | `1,10,9` |
| ✅ | `['1','2','3'].map(parseInt).join()` | `1,NaN,NaN` | `1,NaN,NaN` |
| ✅ | `'5'-3+'5'` | `25` | `25` |
| ✅ | `0.1*3` | `0.30000000000000004` | `0.30000000000000004` |
| ✅ | `JSON.stringify(Object.groupBy([1,2,3],x=>x%2?'odd':'even'))` | `{"odd":[1,3],"even":[2]}` | `{"odd":[1,3],"even":[2]}` |
| ✅ | `[...new Set([1,2,3]).intersection(new Set([2,3,4]))].join()` | `2,3` | `2,3` |
| 👀 | `String(typeof Temporal!=='undefined'&&Temporal.PlainDate.from('2026-12-25').add({days:7}))` | `2027-01-01` | `false` |
| ✅ | `[3,1,2].toSorted().join()` | `1,2,3` | `1,2,3` |
| ✅ | `[1,2,3,4].values().filter(x=>x%2).toArray().join()` | `1,3` | `1,3` |
| 👀 | `foo` | `!ReferenceError: ` | `!ReferenceError: foo is not defined` |
| 👀 | `undefined.x` | `!TypeError: ` | `!TypeError: Cannot read properties of undefined (reading 'x')` |
| 👀 | `({}).go()` | `!TypeError: expected a function` | `!TypeError: {}.go is not a function` |
| 👀 | `(()=>{const a=1;a=2})()` | `!TypeError: cannot reassign an immutable binding` | `!TypeError: Assignment to constant variable.` |
| 👀 | `JSON.parse('{bad}')` | `!SyntaxError: invalid JSON at byte 2` | `!SyntaxError: Expected property name or '}' in JSON at position 1 (line 1 column 2)` |
| 👀 | `new Date(NaN).toISOString()` | `!RangeError: ` | `!RangeError: Invalid time value` |
| 👀 | `new Array(-1)` | `!RangeError: ` | `!RangeError: Invalid array length` |
| 👀 | `new RegExp('(')` | `!SyntaxError: unterminated RegExp group` | `!SyntaxError: Invalid regular expression: /(/: Unterminated group` |
| 👀 | `(()=>{const a={};a.a=a;return JSON.stringify(a)})()` | `!TypeError: JSON.stringify: cyclic object` | `!TypeError: Converting circular structure to JSON     --> starting at object with construc` |
| 👀 | `1n+1` | `!TypeError: cannot mix BigInt and Number` | `!TypeError: Cannot mix BigInt and other types, use explicit conversions` |
| 👀 | `Symbol('x')+''` | `!TypeError: ` | `!TypeError: Cannot convert a Symbol value to a string` |
| 👀 | `(()=>{class A{};A()})()` | `!TypeError: ` | `!TypeError: Class constructor A cannot be invoked without 'new'` |
| ✅ | `(function add(a,b){return a+b}).toString()` | `function add(a,b){return a+b}` | `function add(a,b){return a+b}` |
| ✅ | `(class A{}).toString()` | `class A{}` | `class A{}` |
| ✅ | `Array.from({length:15},(_,i)=>(++i%3?'':'Fizz')+(i%5?'':'Buzz')\|\|i).join()` | `1,2,Fizz,4,Buzz,Fizz,7,8,Fizz,Buzz,11,Fizz,13,14,FizzBuzz` | `1,2,Fizz,4,Buzz,Fizz,7,8,Fizz,Buzz,11,Fizz,13,14,FizzBuzz` |
| ✅ | `(()=>{let a=0n,b=1n;for(let i=0;i<90;i++)[a,b]=[b,a+b];return String(a)})()` | `2880067194370816120` | `2880067194370816120` |
| ✅ | `(()=>{let n=0;(function h(k){if(k){h(k-1);n++;h(k-1)}})(10);return n})()` | `1023` | `1023` |
| ✅ | `(()=>{let c=0;(function q(r,a,b,d){if(r==6){c++;return}for(let i=0;i<6;i++)if(!a[i]&&!b[r+` | `4` | `4` |
