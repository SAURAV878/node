global.mylet = 42;
console.log(global.mylet);

// if we do window it says refernce error;



const v8 = require('v8');
const fs = require('fs');

const heapStats = v8.getHeapStatistics();

console.log('heap size limit: ', (heapStats.heap_size_limit /1024 / 1024).toFixed(2));

console.log('total heap size : ', (heapStats.total_heap_size /1024 / 1024).toFixed(2));

console.log('Used heap size : ', (heapStats.used_heap_size /1024 / 1024).toFixed(2));

console.log(`V8 version: ${process.versions.v8}`);

console.log('before file read');

fs,fs.readFile('myfile.txt', 'utf-8', (err, data) => {
    if (err) throw err;
    console.log('file contents: ', data);
});

console.log('after file read');

