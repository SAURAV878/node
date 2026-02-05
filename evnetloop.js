console.log('Frist');
setTimeout(() => {
    console.log('thrid');
}, 0);

Promise.resolve().then(() => {
    console.log('second');
});


console.log('Fourth');

console.log('1');

process.nextTick(() => {
    console.log('2');
});

Promise.resolve().then(() => {
    console.log('3');
});

setTimeout (() => {
    console.log('4');
}, 1000);

setImmediate(() => {
    console.log('5');
})

console.log('6');


function fetchData(id) {
  return new Promise(resolve => {
    setTimeout(() => resolve(`Data for ID ${id}`), 1000);
  });
}


async function fetchSequential() {
  console.time('sequential');
  const data1 = await fetchData(1);
  const data2 = await fetchData(2);
  const data3 = await fetchData(3);
  console.timeEnd('sequential');
  return [data1, data2, data3];
}


async function fetchParallel() {
  console.time('parallel');
  const results = await Promise.all([
    fetchData(1),
    fetchData(2),
    fetchData(3)
  ]);
  console.timeEnd('parallel');
  return results;
}


async function runDemo() {
  console.log('Running sequentially...');
  const seqResults = await fetchSequential();
  console.log(seqResults);
  
  console.log('\nRunning in parallel...');
  const parResults = await fetchParallel();
  console.log(parResults);
}

runDemo();

              
