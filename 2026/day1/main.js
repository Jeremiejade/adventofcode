const fs = require('fs');

fs.readFile('./input', 'utf8',(err, data) => {
const r = data
    .toString()
    .trim()
    .split('\n')
    .reduce((acc, cur) => {
        acc[cur] ? acc[cur] = acc[cur] + 1 : acc[cur] = 1
        return acc
    }, {})
    const sort = Object.entries(r).sort(([key, value], [keyb, valueb]) => {
        return  value - valueb
    })
  console.log(sort[0][0] * sort[1][0] * sort[2][0])
});
