const schedule = require('node-schedule');
const express = require('express');


// do tasks at a specific time and date
const date = new Date(2025, 8, 13, 14, 5, 0); 
 schedule.scheduleJob(date, function(){
    console.log('The answer to life, the universe, and everything!');
    console.log('Job executed at:', new Date());

});

// repeat tasks at a specific interval
let count = 0;
let n=4;

const job = schedule.scheduleJob('*/3 * * * * *', function(){
    console.count('This job runs every 3 seconds');
    console.log('Current time:', new Date());
    count++;
    if (count === n) {
    job.cancel(); // Cancel the job after it runs once
    console.log('Job cancelled after', n, 'executions');
    }
});

    
